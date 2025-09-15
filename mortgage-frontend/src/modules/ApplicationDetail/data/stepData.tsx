import { ZodSchema } from "zod";
import ContractSvg from "@/assets/icons/contract.svg";
import FlagSvg from "@/assets/icons/flag.svg";
import IdCardSvg from "@/assets/icons/id-card.svg";
import LockSvg from "@/assets/icons/lock.svg";
import PolicySvg from "@/assets/icons/policy.svg";
import GroupSvg from "@/assets/icons/group.svg";
import AddUserSvg from "@/assets/icons/add-user.svg";
import HouseSvg from "@/assets/icons/house.svg";
import GavelSvg from "@/assets/icons/gavel.svg";
import BuildingSvg from "@/assets/icons/building.svg";
import MailBoxSvg from "@/assets/icons/mail-box.svg";
import EmployeeSvg from "@/assets/icons/employee.svg";
import StarSvg from "@/assets/icons/star.svg";
import CarSvg from "@/assets/icons/car.svg";
import CreditCardSvg from "@/assets/icons/credit-card.svg";
import CoinsSvg from "@/assets/icons/coins.svg";
import AtmSvg from "@/assets/icons/atm.svg";
import BankSvg from "@/assets/icons/bank.svg";
import CheckedFormSvg from "@/assets/icons/checked-form.svg";
import RoadSvg from "@/assets/icons/road.svg";
import UmbrellaSvg from "@/assets/icons/umbrella.svg";
import DocumentsSvg from "@/assets/icons/documents.svg";
import {
  TermsEngagementForm,
  TermsEngagementSchema,
} from "../forms/TermsEngagementForm";
import {
  PersonalDisclosureStatementForm,
  PersonalDiscolosureStatementSchema,
} from "../forms/PersonalDisclosureStatementForm";
import {
  PrivacyPolicyForm,
  PrivacyPolicySchema,
} from "../forms/PrivacyPolicyForm";
import { YourGoalsForm, YourGoalsSchema } from "../forms/YourGoalsForm";
import { YourDetailsForm, YourDetailsSchema } from "../forms/YourDetailsForm";
import {
  YourHouseholdForm,
  YourHouseholdSchema,
} from "../forms/YourHouseholdForm";
import { ToPurchaseForm, ToPurchaseSchema } from "../forms/ToPurchaseForm";
import {
  OtherPropertiesForm,
  OtherPropertiesSchema,
} from "../forms/OtherPropertiesForm";
import { JobHistoryForm, JobHistorySchema } from "../forms/JobHistoryForm";
import {
  CreditHistoryForm,
  CreditHistorySchema,
} from "../forms/CreditHistoryForm";
import { LiabilitiesForm, LiabilitiesSchema } from "../forms/LiabilitiesForm";
import { IncomesForm, IncomesSchema } from "../forms/IncomesForm";
import { ExpensesForm, ExpensesSchema } from "../forms/ExpensesForm";
import { LendersForm, LendersSchema } from "../forms/LendersForm";
import {
  LoanFeaturesForm,
  LoanFeaturesSchema,
} from "../forms/LoanFeaturesForm";
import { FuturePlansForm, FuturePlansSchema } from "../forms/FuturePlansForm";
import { ServicesForm, ServicesSchema } from "../forms/ServicesForm";
import { DeclarationForm, DeclarationSchema } from "../forms/DeclarationForm";
import { SignForm, SignatureSchema } from "../forms/SignForm";
import { YourHomeForm, YourHomeSchema } from "../forms/YourHomeForm";
import {
  AddressHistoryForm,
  AddressHistorySchema,
} from "../forms/AddressHistoryForm";
import { AssetsForm, AssetsSchema } from "../forms/AssetsForm";
import {
  CoApplicantsForm,
  CoApplicantsSchema,
} from "../forms/CoApplicantsForm";

export interface Step {
  label: string;
  subtitle: string;
  icon: React.ReactNode; // For custom SVG icons
  schema: ZodSchema;
  formComponent: React.FC;
}

export interface Section {
  title: string;
  steps: Step[];
}

export const sections: Section[] = [
  {
    title: "Terms",
    steps: [
      {
        label: "Terms of engagement",
        subtitle: "Agree to the terms",
        icon: <img src={PolicySvg} alt="ToE" width={24} height={24} />,
        schema: TermsEngagementSchema,
        formComponent: TermsEngagementForm,
      },
      {
        label: "Personal disclosure statement",
        subtitle: "Agree to the personal disclosure statement",
        icon: <img src={ContractSvg} alt="PDS" width={24} height={24} />,
        schema: PersonalDiscolosureStatementSchema,
        formComponent: PersonalDisclosureStatementForm,
      },
      {
        label: "Privacy policy",
        subtitle: "Agree to the privacy policy",
        icon: <img src={LockSvg} alt="Privacy" width={24} height={24} />,
        schema: PrivacyPolicySchema,
        formComponent: PrivacyPolicyForm,
      },
    ],
  },
  {
    title: "Goals",
    steps: [
      {
        label: "Your goals",
        subtitle: "What are you looking to do?",
        icon: <img src={FlagSvg} alt="Goals" width={24} height={24} />,
        schema: YourGoalsSchema,
        formComponent: YourGoalsForm,
      },
    ],
  },
  {
    title: "Applicants",
    steps: [
      {
        label: "Your details",
        subtitle: "Your contact details",
        icon: <img src={IdCardSvg} alt="Your details" width={24} height={24} />,
        schema: YourDetailsSchema,
        formComponent: YourDetailsForm,
      },
      {
        label: "Your household",
        subtitle: "Your household members",
        icon: (
          <img src={GroupSvg} alt="Your household" width={24} height={24} />
        ),
        schema: YourHouseholdSchema,
        formComponent: YourHouseholdForm,
      },
      {
        label: "Co-applicants",
        subtitle: "Tell us if you have any co-applicants",
        icon: (
          <img src={AddUserSvg} alt="Co-applicants" width={24} height={24} />
        ),
        schema: CoApplicantsSchema,
        formComponent: CoApplicantsForm,
      },
    ],
  },
  {
    title: "Properties",
    steps: [
      {
        label: "Your home",
        subtitle: "Where do you live today?",
        icon: <img src={HouseSvg} alt="Your Home" width={24} height={24} />,
        schema: YourHomeSchema,
        formComponent: YourHomeForm,
      },
      {
        label: "To Purchase",
        subtitle: "Is there a property you want to purchase?",
        icon: <img src={GavelSvg} alt="To Purchase" width={24} height={24} />,
        schema: ToPurchaseSchema,
        formComponent: ToPurchaseForm,
      },
      {
        label: "Other properties",
        subtitle: "Do you own any other properties?",
        icon: (
          <img
            src={BuildingSvg}
            alt="Other properties"
            width={24}
            height={24}
          />
        ),
        schema: OtherPropertiesSchema,
        formComponent: OtherPropertiesForm,
      },
    ],
  },
  {
    title: "History",
    steps: [
      {
        label: "Address history",
        subtitle: "Tell us about your address history",
        icon: (
          <img src={MailBoxSvg} alt="Address history" width={24} height={24} />
        ),
        schema: AddressHistorySchema,
        formComponent: AddressHistoryForm,
      },
      {
        label: "Employment",
        subtitle: "Tell us about your employment history",
        icon: (
          <img
            src={EmployeeSvg}
            alt="Employment history"
            width={24}
            height={24}
          />
        ),
        schema: JobHistorySchema,
        formComponent: JobHistoryForm,
      },
      {
        label: "Credit history",
        subtitle: "Your credit history",
        icon: <img src={StarSvg} alt="Credit history" width={24} height={24} />,
        schema: CreditHistorySchema,
        formComponent: CreditHistoryForm,
      },
    ],
  },
  {
    title: "Financial position",
    steps: [
      {
        label: "Assets",
        subtitle: "What are your assets?",
        icon: <img src={CarSvg} alt="Assets" width={24} height={24} />,
        schema: AssetsSchema,
        formComponent: AssetsForm,
      },
      {
        label: "Liabilities",
        subtitle: "What are your liabilities?",
        icon: (
          <img src={CreditCardSvg} alt="Liabilities" width={24} height={24} />
        ),
        schema: LiabilitiesSchema,
        formComponent: LiabilitiesForm,
      },
      {
        label: "Income",
        subtitle: "What is your income?",
        icon: <img src={CoinsSvg} alt="Income" width={24} height={24} />,
        schema: IncomesSchema,
        formComponent: IncomesForm,
      },
      {
        label: "Expenses",
        subtitle: "What are your expenses?",
        icon: <img src={AtmSvg} alt="Expenses" width={24} height={24} />,
        schema: ExpensesSchema,
        formComponent: ExpensesForm,
      },
    ],
  },
  {
    title: "Preferences",
    steps: [
      {
        label: "Lenders",
        subtitle: "Current and preferred lenders",
        icon: <img src={BankSvg} alt="Banking" width={24} height={24} />,
        schema: LendersSchema,
        formComponent: LendersForm,
      },
      {
        label: "Loan features",
        subtitle: "Preferences for your loan",
        icon: (
          <img
            src={CheckedFormSvg}
            alt="Loan features"
            width={24}
            height={24}
          />
        ),
        schema: LoanFeaturesSchema,
        formComponent: LoanFeaturesForm,
      },
    ],
  },
  {
    title: "Looking ahead",
    steps: [
      {
        label: "Future plans",
        subtitle: "What are your future plans?",
        icon: <img src={RoadSvg} alt="Future plans" width={24} height={24} />,
        schema: FuturePlansSchema,
        formComponent: FuturePlansForm,
      },
    ],
  },
  {
    title: "Services",
    steps: [
      {
        label: "Services",
        subtitle: "Let's talk about your team",
        icon: <img src={UmbrellaSvg} alt="Services" width={24} height={24} />,
        schema: ServicesSchema,
        formComponent: ServicesForm,
      },
    ],
  },
  {
    title: "Declaration",
    steps: [
      {
        label: "Declaration",
        subtitle: "Confirm this information is correct",
        icon: (
          <img src={DocumentsSvg} alt="Declaration" width={24} height={24} />
        ),
        schema: DeclarationSchema,
        formComponent: DeclarationForm,
      },
    ],
  },
  {
    title: "Signature",
    steps: [
      {
        label: "Signature",
        subtitle: "Sign your application",
        icon: <img src={FlagSvg} alt="Signature" width={24} height={24} />,
        schema: SignatureSchema,
        formComponent: SignForm,
      },
    ],
  },
];

export const allSteps = sections.flatMap((section) => section.steps);
export const TOTAL_STEPS = allSteps.length;
