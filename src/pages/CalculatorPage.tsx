import CostCalculator from '../components/calculator/CostCalculator';
import { Currency } from '../data/types';

interface CalculatorPageProps {
  currency: Currency;
}

export default function CalculatorPage({ currency }: CalculatorPageProps) {
  return <CostCalculator currency={currency} />;
}
