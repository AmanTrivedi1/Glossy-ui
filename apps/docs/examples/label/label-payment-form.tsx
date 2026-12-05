import {
  Button,
  Checkbox,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
} from "@glossy-ui/react";

export function LabelPaymentForm() {
  return (
    <form
      aria-labelledby="payment-form-heading"
      className="grid w-full max-w-2xl gap-glossy-5"
    >
      <header className="grid gap-glossy-1">
        <h3 className="text-glossy-lg font-semibold" id="payment-form-heading">
          Payment method
        </h3>
        <p className="text-glossy-sm text-glossy-foreground/70">
          All transactions are secure and encrypted.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-glossy-4 sm:grid-cols-2">
        <Field className="sm:col-span-2">
          <FieldLabel htmlFor="payment-name">Name on card</FieldLabel>
          <Input
            autoComplete="cc-name"
            id="payment-name"
            name="name"
            placeholder="Alex Morgan"
          />
        </Field>
        <Field className="sm:col-span-2">
          <FieldLabel htmlFor="payment-number">Card number</FieldLabel>
          <Input
            autoComplete="cc-number"
            id="payment-number"
            inputMode="numeric"
            name="cardNumber"
            placeholder="1234 5678 9012 3456"
          />
          <FieldDescription>Enter the 16-digit number on your card.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="payment-expiry">Expiry date</FieldLabel>
          <Input
            autoComplete="cc-exp"
            id="payment-expiry"
            name="expiry"
            placeholder="MM / YY"
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="payment-cvc">Security code</FieldLabel>
          <Input
            autoComplete="cc-csc"
            id="payment-cvc"
            inputMode="numeric"
            name="cvc"
            placeholder="CVC"
          />
        </Field>
      </div>
      <div className="flex items-center gap-glossy-3">
        <Checkbox id="billing-same" name="billingSame" />
        <FieldLabel htmlFor="billing-same">
          Billing address is the same as shipping
        </FieldLabel>
      </div>
      <Button className="w-fit" type="button">
        Review payment method
      </Button>
    </form>
  );
}
