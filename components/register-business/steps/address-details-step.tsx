"use client";

import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RegisterBusinessFormFields } from "@/lib/schemas/register-business";

export function AddressDetailsStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<RegisterBusinessFormFields>();

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">
          Business address
        </h2>
        <p className="text-sm text-muted-foreground">
          Primary location used for your business operations.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="address">Address line 1</Label>
          <Input
            id="address"
            autoComplete="street-address"
            {...register("address")}
            aria-invalid={!!errors.address}
          />
          {errors.address && (
            <p className="text-sm text-destructive">{errors.address.message}</p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="address_2">Address line 2 (optional)</Label>
          <Input
            id="address_2"
            {...register("address_2")}
            aria-invalid={!!errors.address_2}
          />
          {errors.address_2 && (
            <p className="text-sm text-destructive">
              {errors.address_2.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            {...register("city")}
            aria-invalid={!!errors.city}
          />
          {errors.city && (
            <p className="text-sm text-destructive">{errors.city.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="state">State / province</Label>
          <Input
            id="state"
            {...register("state")}
            aria-invalid={!!errors.state}
          />
          {errors.state && (
            <p className="text-sm text-destructive">{errors.state.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="zip_code">Zip / postal code</Label>
          <Input
            id="zip_code"
            autoComplete="postal-code"
            {...register("zip_code")}
            aria-invalid={!!errors.zip_code}
          />
          {errors.zip_code && (
            <p className="text-sm text-destructive">
              {errors.zip_code.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Input
            id="country"
            autoComplete="country-name"
            {...register("country")}
            aria-invalid={!!errors.country}
          />
          {errors.country && (
            <p className="text-sm text-destructive">{errors.country.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
