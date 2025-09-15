import { useState } from "react";
import { useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import MuiAccordion, { AccordionProps } from "@mui/material/Accordion";
import MuiAccordionSummary, {
  AccordionSummaryProps,
  accordionSummaryClasses,
} from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import ExpandCircleDownOutlinedIcon from "@mui/icons-material/ExpandCircleDownOutlined";
import List from "@mui/material/List";
import MuiListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Box from "@mui/material/Box";
import PencilSvg from "@/assets/icons/pencil.svg";
import ExpenseFormModal from "./ExpenseFormModal";
import { expensesFormQuestions } from "./lib/questions";
import { Expense } from "./lib/schemas";
import { toCamelCase } from "../../../../utils/stringUtils";

const Accordion = styled((props: AccordionProps) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&::before": {
    display: "none",
  },
  marginBottom: theme.spacing(1),
}));

const AccordionSummary = styled((props: AccordionSummaryProps) => (
  <MuiAccordionSummary
    expandIcon={<ExpandCircleDownOutlinedIcon />}
    {...props}
  />
))(({ theme }) => ({
  flexDirection: "row-reverse",
  padding: theme.spacing(1.5),
  [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]:
    {
      transform: "rotate(180deg)",
    },
  [`& .${accordionSummaryClasses.content}`]: {
    marginLeft: theme.spacing(1),
    justifyContent: "space-between",
  },
  ...theme.applyStyles("dark", {
    backgroundColor: "rgba(255, 255, 255, .05)",
  }),
}));

const AccordionDetails = styled(MuiAccordionDetails)(() => ({
  padding: 0,
  borderTop: "1px solid rgba(0, 0, 0, .125)",
}));

const ListItem = styled(MuiListItem)(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
}));

const ExpensesForm = () => {
  const {
    getValues,
    setValue,
    formState: { isDirty, dirtyFields },
  } = useFormContext();
  const [showModal, setShowModal] = useState(false);
  const [expenseId, setExpenseId] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [currentExpense, setCurrentExpense] = useState<Expense>();
  const handleExpenseClick = (questionId: string, option: string) => {
    const expenseId = `${questionId}.${toCamelCase(option)}`;
    const data = getValues(expenseId);
    setModalTitle(option);
    setExpenseId(expenseId);
    setCurrentExpense(data);
    setShowModal(true);
  };

  console.log("dirtyFields: ", isDirty, dirtyFields);

  const handleUpdateExpense = (expense: Expense, expenseId: string) => {
    console.log("update expense: ", expense, expenseId);
    setValue(expenseId, expense, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const getExpenses = () => {
    const expenses: Record<string, number> = {};
    let totalExpense = 0;
    expensesFormQuestions.forEach((question) => {
      let optionExpense = 0;
      question.options.forEach((option) => {
        const optionId = toCamelCase(option);
        const expenseAmount =
          getValues(`${question.id}.${optionId}`)?.amount || 0;
        expenses[optionId] = expenseAmount;
        optionExpense += expenseAmount;
      });
      expenses[question.id] = optionExpense;
      totalExpense += expenses[question.id];
    });
    expenses.total = totalExpense;
    return expenses;
  };

  const expenses = getExpenses();

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Expenses
        </Typography>
      </Grid>

      <Grid size={12}>
        <Typography variant="h5" gutterBottom>
          Your expenses are ${expenses.total} per month
        </Typography>
      </Grid>

      <Grid container size={12}>
        <Typography>
          To help create a living budget we've come up with a set of common
          expense items that you can play with. It's important to be sure you
          can afford a loan and cover your basic living costs.
        </Typography>
        <Typography>
          Examples include: Food & Drinks, Gym & Sports, School Fees, Travel &
          Holidays etc
        </Typography>
      </Grid>

      <Grid size={12}>
        {expensesFormQuestions.map((question) => (
          <Accordion key={question.id}>
            <AccordionSummary aria-controls={question.caption} id={question.id}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Box
                  sx={{
                    marginRight: "0.5rem",
                    height: "1rem",
                    width: "1rem !important",
                    borderRadius: "0.25rem",
                    backgroundColor: question.color,
                  }}
                />
                <Typography>{question.caption}</Typography>
              </Box>
              <Typography>${expenses[question.id]} per month</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <List disablePadding>
                {question.options.map((option) => (
                  <ListItem
                    disablePadding
                    key={option}
                    secondaryAction={<img src={PencilSvg} width={20} />}
                  >
                    <ListItemButton
                      onClick={() => {
                        handleExpenseClick(question.id, option);
                      }}
                    >
                      <ListItemText>
                        <Box
                          display={"flex"}
                          justifyContent={"space-between"}
                          alignItems={"center"}
                        >
                          <Typography>{option}</Typography>
                          <Box>
                            <Typography align="right">
                              ${expenses[toCamelCase(option)]}
                            </Typography>
                            <Typography variant="body2" align="right">
                              per month
                            </Typography>
                          </Box>
                        </Box>
                      </ListItemText>
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        ))}
      </Grid>

      <ExpenseFormModal
        open={showModal}
        onClose={() => {
          setShowModal(false);
        }}
        title={modalTitle}
        expenseId={expenseId}
        defaultExpense={currentExpense}
        handleUpdateExpense={handleUpdateExpense}
      />
    </Grid>
  );
};

export default ExpensesForm;
