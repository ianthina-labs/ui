import { cn } from "../../utils/cn";
import { TextField, type TextFieldProps } from "../TextField";
import { Button } from "../Button";

export interface AmountInputProps extends Omit<TextFieldProps, "type" | "endAdornment"> {
  tokenSymbol?: string;
  balance?: string;
  onMax?: () => void;
}

export function AmountInput({
  tokenSymbol = "MON",
  balance,
  onMax,
  className,
  ...props
}: AmountInputProps) {
  return (
    <div className={cn("ia-amount", className)}>
      <TextField
        inputMode="decimal"
        placeholder="0.0"
        endAdornment={
          <span className="ia-amount-token">
            {onMax ? (
              <Button type="button" variant="ghost" size="sm" onClick={onMax}>
                Max
              </Button>
            ) : null}
            <strong>{tokenSymbol}</strong>
          </span>
        }
        {...props}
      />
      {balance ? <div className="ia-amount-balance">Balance: {balance}</div> : null}
    </div>
  );
}
