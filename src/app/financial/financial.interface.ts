export interface Catalogue {
  id: string;
  name: string;
  description: string;
  state: boolean;
  createdAt: string;
  updatedAt?: string;
  createdBy: string;
  updatedBy?: string;
}
export interface ValidationFailure {
  propertyName: string;
  errorMessage: string;
  attemptedValue: object;
  customerState: object;
  errorCode: string;
}
export interface Module extends Catalogue {
  image: string;
  path: string;

  operations?: Operations[];
}
export interface Operations {
  id: string;
  idModule: string;
  name: string;
  description: string;
  icon: string;
  path: string;
  isVisible: boolean;
  createdAt: string;
  updatedAt?: string;

  module?: Module;
}
export interface Authorizations {
  module: Module;
  operations: Operations[];
}

export interface AuthResponse {
  name: string;
  userName: string;
  email: string;
  token: string;
  redirect: string;
  userId: string;
  operations: Authorizations[];
}

export type ApiResponse<T> =
  | {
      success: true;
      data: T;
      message?: string;
      totalResults: number;
    }
  | {
      success: false;
      data: ValidationFailure[] | null;
      message?: string;
      totalResults: number;
    };

export interface Budget {
  id: number;
  authorizedAmount: number;
  availableAmount: number;
  committedAmount: number;
  period: number;
  state: number;
  createdBy: number;
  updatedBy: number;
  createdAt: string;
  updatedAt: string;
}

export interface Request {
  id: number;
  originId: number;
  requestAmount: number;
  name: string;
  reason: string;
  requestDate: string;
  requestStatusId: number;
  approvedDate: string;
  email: string;
  rejectionReason: string;
  authorizedReason: string;
  priorityId: number;
  state: number;
  createdBy: number;
  updatedBy: number;
  createdAt: string;
  updatedAt: string;
  origin: Origin;
  requestStatus: Origin;
  priority: Origin;
}

export interface BudgetItem {
  id: number;
  budgetId: number;
  amount: number;
  originId: number;
  splitTypeId: number;
  requestId: number;
  state: number;
  createdAt: string;
  updatedAt: string;
  createdBy: number;
  updatedBy: number;
  budget: Budget;
  origin: Origin;
  splitType: Origin;
  request: Request;
}

export interface Origin {
  id: string;
  name: string;
  state: number;
  createdBy: number;
  updatedBy: number;
  createdAt: string;
  updatedAt: string;
}
