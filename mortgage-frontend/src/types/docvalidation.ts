export interface ValidationResponse {
  FirstName?: string;
  LastName?: string;
  DateOfBirth?: string;
  DateOfExpiration?: string;
  DocumentNumber?: string;
  Address?: string;
  ServiceStartDate?: string;
  ServiceEndDate?: string;
  [key: string]: any; // Allows for any other properties that may come back.
}

