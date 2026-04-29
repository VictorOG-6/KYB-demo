"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  registerBusinessSchema,
  registerBusinessStepFields,
  registerBusinessTabIds,
  type RegisterBusinessFormFields,
  type RegisterBusinessTabId,
} from "@/lib/schemas/register-business";

import { AddressDetailsStep } from "./steps/address-details-step";
import { BusinessDetailsStep } from "./steps/business-details-step";
import { ContactDetailsStep } from "./steps/contact-details-step";
import { OwnerDetailsStep } from "./steps/owner-details-step";

const FORM_STORAGE_KEY = "kyb-details-form";

const TAB_LABELS: Record<RegisterBusinessTabId, string> = {
  business: "Business",
  contact: "Contact",
  address: "Address",
  owner: "Owner",
};

function onSubmit(data: RegisterBusinessFormFields) {
  console.log("KYB submit", data);
}

export function RegisterBusinessForm() {
  const [activeTab, setActiveTab] = useState<RegisterBusinessTabId>("business");

  const form = useForm<RegisterBusinessFormFields>({
    resolver: zodResolver(registerBusinessSchema),
    defaultValues: {
      business_name: "",
      cac_number: "",
      cac_document: undefined,
      business_type: "sole_proprietorship",
      industry: "",
      email: "",
      phone_number: "",
      address: "",
      address_2: "",
      city: "",
      state: "",
      zip_code: "",
      country: "",
      owner_name: "",
      owner_nin: "",
      owner_bvn: "",
      date_of_birth: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FORM_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<RegisterBusinessFormFields>;
      form.reset({
        ...form.getValues(),
        ...parsed,
        cac_document: undefined,
      });
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- hydrate once
  }, []);

  useEffect(() => {
    /* react-hook-form watch — React Compiler skips memoization here */
    // eslint-disable-next-line react-hooks/incompatible-library -- persistence subscription
    const subscription = form.watch((value) => {
      try {
        const snapshot = { ...value } as Record<string, unknown>;
        delete snapshot.cac_document;
        localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(snapshot));
      } catch (e) {
        console.error("Failed to store KYB form:", e);
      }
    });
    return () => subscription.unsubscribe();
  }, [form]);

  const currentIndex = registerBusinessTabIds.indexOf(activeTab);

  const goNext = async () => {
    const fields = registerBusinessStepFields[activeTab];
    const valid = await form.trigger([...fields], { shouldFocus: true });
    if (!valid) return;
    const next = registerBusinessTabIds[currentIndex + 1];
    if (next) setActiveTab(next);
  };

  const goPrev = () => {
    const prev = registerBusinessTabIds[currentIndex - 1];
    if (prev) setActiveTab(prev);
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6"
        noValidate
      >
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as RegisterBusinessTabId)}
          className="w-full"
        >
          <TabsList
            variant="line"
            className="flex h-auto w-full flex-wrap justify-start gap-1"
          >
            {registerBusinessTabIds.map((id) => (
              <TabsTrigger
                key={id}
                value={id}
                className="shrink-0 cursor-pointer"
              >
                {TAB_LABELS[id]}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="business" className="mt-6">
            <BusinessDetailsStep />
          </TabsContent>
          <TabsContent value="contact" className="mt-6">
            <ContactDetailsStep />
          </TabsContent>
          <TabsContent value="address" className="mt-6">
            <AddressDetailsStep />
          </TabsContent>
          <TabsContent value="owner" className="mt-6">
            <OwnerDetailsStep />
          </TabsContent>
        </Tabs>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="cursor-pointer"
          >
            Previous
          </Button>
          <div className="flex gap-2">
            {currentIndex < registerBusinessTabIds.length - 1 ? (
              <Button
                type="button"
                onClick={goNext}
                className="bg-[#009440] cursor-pointer"
              >
                Next step
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={!form.formState.isValid}
                className="bg-[#009440] cursor-pointer"
              >
                Submit verification
              </Button>
            )}
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
