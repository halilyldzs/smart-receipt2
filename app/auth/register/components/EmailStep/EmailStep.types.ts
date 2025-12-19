export interface EmailStepProps {
    onNext: (email: string, name: string) => void;
    defaultEmail?: string;
    defaultName?: string;
  }