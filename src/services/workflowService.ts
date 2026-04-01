import { prisma } from '@/lib/prisma';

export const WORKFLOW_STAGES = [
  { step: 1, name: 'Application Registration', durationDays: 1 },
  { step: 2, name: 'Document Verification', durationDays: 10 },
  { step: 3, name: 'Planning Check', durationDays: 15 },
  { step: 4, name: 'Technical Review', durationDays: 15 },
  { step: 5, name: 'External Clearances', durationDays: 10 },
  { step: 6, name: 'Field Inspection', durationDays: 5 },
  { step: 7, name: 'Objection Cycle', durationDays: 30 },
  { step: 8, name: 'Final Approval', durationDays: 3 },
  { step: 9, name: 'Sanction', durationDays: 2 }
];

export class WorkflowService {
  static async canMoveToNextStage(appId: string) {
    const app = await prisma.buildingApplication.findUnique({
      where: { id: appId },
      include: { workflowStages: true, documents: true, objections: true }
    });

    if (!app) throw new Error("Application not found");
    const currentStep = app.workflowStages.length;
    
    // Simplistic rules based on Prompt 17
    const missingItems = [];
    if (currentStep === 2) {
      const allVerified = app.documents.every(d => d.status === 'VERIFIED');
      if (!allVerified) missingItems.push("All documents must be verified");
    }

    if (currentStep === 5) {
      if (app.documents.filter(d => d.documentType === 'FIRE_NOC').length === 0) {
        missingItems.push("Missing FIRE NOC");
      }
    }

    if (currentStep === 7) {
      const allResolved = app.objections.every(o => o.status === 'RESOLVED');
      if (!allResolved) missingItems.push("All objections must be resolved");
    }

    return {
      canProceed: missingItems.length === 0,
      missingItems
    };
  }

  static async moveToNextStage(appId: string, assignedOfficerId: string) {
    const check = await this.canMoveToNextStage(appId);
    if (!check.canProceed) return { success: false, errors: check.missingItems };

    const app = await prisma.buildingApplication.findUnique({
      where: { id: appId },
      include: { workflowStages: true }
    });

    if (!app) return { success: false, error: 'Not found' };
    const nextStep = app.workflowStages.length + 1;
    if (nextStep > 9) return { success: false, error: 'Already completed' };

    const stageConfig = WORKFLOW_STAGES.find(s => s.step === nextStep);

    await prisma.workflowStage.create({
      data: {
        applicationId: app.id,
        stageNumber: nextStep,
        stageName: stageConfig?.name || `Stage ${nextStep}`,
        status: 'IN_PROGRESS',
        assignedTo: assignedOfficerId
      }
    });

    if (nextStep === 9) {
      await prisma.buildingApplication.update({
        where: { id: app.id },
        data: { status: 'APPROVED', approvalDate: new Date() }
      });
    }

    return { success: true };
  }
}
