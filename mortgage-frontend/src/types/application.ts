export type ApplicationMetaData = {
  id: string;
  application_name: string;
  status: string;
  current_step: number;
  created_at: string;
  updated_at: string;
  submitted_at: string | null;
  cancelled_at: string | null;
};

export type ApplicationStepData = {
  step_number: number;
  data: { [x: string]: unknown };
  completed: boolean;
  updated_at: string;
};

export type Application = {
  application: ApplicationMetaData;
  steps: ApplicationStepData[];
};
