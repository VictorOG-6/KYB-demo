import Image from "next/image";

import { RegisterBusinessForm } from "@/components/register-business/register-business-form";

export default function Home() {
  return (
    <main>
      <section className="mx-auto max-w-3xl px-5 py-10 md:px-0">
        <Image
          src="/logo.png"
          alt="Afripay Logo"
          width={160}
          height={40}
          className="mb-8 h-10 w-auto object-contain object-left"
        />
        <div className="space-y-8">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              Business verification
            </h1>
            <p className="text-muted-foreground">
              Complete each step below. You can switch tabs anytime; use{" "}
              <span className="whitespace-nowrap">Next step</span> to validate
              the current section before moving on.
            </p>
          </div>
          <RegisterBusinessForm />
        </div>
      </section>
    </main>
  );
}
