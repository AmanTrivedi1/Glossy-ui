import {
  Field,
  FieldError,
  FieldLabel,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@glossy-ui/react";

export function InputGroupInvalid() {
  return (
    <Field data-invalid>
      <FieldLabel htmlFor="payment-amount">Payment amount</FieldLabel>
      <div className="grid gap-glossy-2">
        <InputGroup>
          <InputGroupAddon position="inline-start">
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            className="ml-2"
            aria-describedby="payment-amount-error"
            aria-invalid="true"
            id="payment-amount"
            inputMode="decimal"
            name="amount"
            placeholder="0.00"
          />
        </InputGroup>
        <FieldError id="payment-amount-error">
          Enter a valid amount.
        </FieldError>
      </div>
    </Field>
  );
}
