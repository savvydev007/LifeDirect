import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid2";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import FileUploadModal from "@/components/FileUploadModal/FileUploadModal";
import IncomeFormModal from "./IncomeFormModal";
import Question from "@/components/FormQuestion/Question";
import documentsSVG from "@/assets/icons/documents.svg";
import CoinsSvg from "@/assets/icons/coins.svg";
import { Incomes, Income } from "./lib/schemas";
import { incomeFormQuestions } from "./lib/questions";
import ItemCard from "../../components/ItemCard/ItemCard";
import { getMonthlyIncome } from "../../../../utils/incomeUtils";

const IncomesForm = () => {
  const { control, watch } = useFormContext<Incomes>();

  const hasIncomes = watch("hasIncome") === "Yes";

  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [currentIncomeIndex, setCurrentIncomeIndex] = useState(-1);

  const {
    append,
    update,
    remove,
    fields: incomes,
  } = useFieldArray({
    control,
    name: "incomes",
  });

  const totalBalance = incomes.reduce(
    (bal, income) => bal + getMonthlyIncome(income.amount, income.freq),
    0
  );

  const handleAddIncome = (property: Income) => {
    append(property);
    setShowIncomeModal(false);
    setCurrentIncomeIndex(-1);
  };

  const handleUpdateIncome = (property: Income, index: number) => {
    update(index, property);
    setShowIncomeModal(false);
    setCurrentIncomeIndex(-1);
  };

  const handleRemoveProperty = (index: number) => {
    remove(index);
  };

  const renderIncome = (income: Income) => {
    return (
      <Grid
        container
        size="grow"
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography align="left">{income.incomeCategory}</Typography>
        <Grid>
          <Typography align="right">
            {Math.round(getMonthlyIncome(income.amount, income.freq))} NZD
            (gross)
          </Typography>
          <Typography align="right">p/month</Typography>
        </Grid>
      </Grid>
    );
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <Typography variant="h4" gutterBottom>
          Income
        </Typography>
      </Grid>

      <Typography variant="h5" gutterBottom>
        What is your income?
      </Typography>

      <Grid size={12} container spacing={3}>
        <Grid size={12}>
          <Question question={incomeFormQuestions[0]} />
        </Grid>

        {hasIncomes && (
          <Grid container size={12}>
            <Grid size={12}>
              <FileUploadModal
                buttonIcon={<img src={documentsSVG} width={32} height={32} />}
                buttonTitle="Upload payslips"
                modalTitle="Upload payslips"
                modalDescription="Please upload your last 3 consecutive payslips."
              />
            </Grid>
            <Grid size={12}>
              <Typography>
                Your income total is {Math.round(totalBalance)} NZD per month
              </Typography>
            </Grid>
            <Grid size={12} container spacing={1}>
              {incomes.map((property, index) => (
                <Grid size={12} key={property.id}>
                  <ItemCard
                    onClick={() => {
                      setCurrentIncomeIndex(index);
                      setShowIncomeModal(true);
                    }}
                  >
                    <Grid
                      container
                      sx={{
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                      }}
                    >
                      <Grid container alignItems={"center"}>
                        <img src={CoinsSvg} height={32} />
                      </Grid>
                      {renderIncome(property)}
                      <Grid>
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveProperty(index);
                          }}
                        >
                          <PersonRemoveIcon />
                        </IconButton>
                      </Grid>
                    </Grid>
                  </ItemCard>
                </Grid>
              ))}
            </Grid>
            <Button
              variant="outlined"
              startIcon={<img src={CoinsSvg} height={32} />}
              sx={{ textTransform: "none", paddingY: 2 }}
              fullWidth
              onClick={() => {
                setCurrentIncomeIndex(-1);
                setShowIncomeModal(true);
              }}
            >
              Add an income
            </Button>
          </Grid>
        )}
      </Grid>

      <IncomeFormModal
        open={showIncomeModal}
        onClose={() => setShowIncomeModal(false)}
        currentIndex={currentIncomeIndex}
        defaultIncome={incomes[currentIncomeIndex]}
        handleAddIncome={handleAddIncome}
        handleUpdateIncome={handleUpdateIncome}
      />
    </Grid>
  );
};

export default IncomesForm;
