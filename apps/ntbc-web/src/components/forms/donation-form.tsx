"use client";

import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import z from "zod";
import {Form, FormControl, FormField, FormItem, FormLabel} from "../ui/form";
import {RadioGroup, RadioGroupItem} from "../ui/radio-group";
import {Input} from "../ui/input";
import {Button} from "../ui/button";
import {LockIcon} from "lucide-react";
import {cn} from "@/lib/utils";

const formSchema = z.object({
  type: z.enum(["monthly", "one-time"]),
  value: z.number().min(1),
});

const content = {
  title: "Make a Donation",
  description: "Preserve BC’s threatened habitats, plants, and animals today.",
  submitButton: "Donate Now",
  securePayment: "Secure Payment",
  values: {
    "one-time": [
      {label: "$50", value: 50},
      {label: "$125", value: 125},
      {label: "$250", value: 250},
      {label: "$500", value: 500},
    ],
    monthly: [
      {label: "$25", value: 25},
      {label: "$40", value: 40},
      {label: "$50", value: 50},
      {label: "$100", value: 100},
    ],
  },
};

export const DonationForm = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(formSchema as any),
    defaultValues: {
      type: "one-time",
      value: 0,
    },
  });

  const handleSubmit = (data: z.infer<typeof formSchema>) => {
    console.log(data);
  };

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="font-sans flex flex-col py-[25px] px-[15px] gap-[20px] md:p-[50px]"
        >
          <h3 className="text-black font-bold uppercase text-[25px] leading-[25px] md:text-[32px] md:leading-[35px] md:tracking-[0%]">
            {content.title}
          </h3>
          <p className="text-black font-light text-[16px] leading-[30px] tracking-[0%] md:text-[20px] md:leading-[25px]">
            {content.description}
          </p>
          <div className="flex-1 flex flex-col gap-[20px]">
            <FormField
              control={form.control}
              name="type"
              render={({field}) => (
                <FormItem>
                  <FormControl className="grid grid-cols-2 gap-0">
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                    >
                      {[
                        {value: "one-time", label: "One Time"},
                        {value: "monthly", label: "Monthly"},
                      ].map((option) => (
                        <FormItem
                          key={option.value}
                          className={cn(
                            "relative flex items-center justify-center py-[12px] border-[3px] border-black",
                            form.watch("type") === option.value
                              ? "bg-black"
                              : "bg-white"
                          )}
                        >
                          <FormControl>
                            <RadioGroupItem
                              value={option.value}
                              className="sr-only"
                            />
                          </FormControl>
                          <FormLabel
                            className={cn(
                              "uppercase font-bold tracking-[0%]",
                              "text-[16px] leading-[24px]",
                              "md:text-[20px] md:leading-[25px]",
                              "after:absolute after:inset-0",
                              form.watch("type") === option.value
                                ? "text-[#f5f0e6]"
                                : "text-black"
                            )}
                          >
                            {option.label}
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="value"
              render={({field}) => (
                <FormItem>
                  <FormControl className="grid grid-cols-2 grid-rows-2 gap-[20px]">
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={`${field.value}`}
                    >
                      {content.values[form.watch("type")].map((option) => (
                        <FormItem
                          key={option.value}
                          className={cn(
                            "relative flex items-center justify-center py-[12px] border-[3px] border-black",
                            form.watch("value") == option.value
                              ? "bg-black"
                              : "bg-white"
                          )}
                        >
                          <FormControl>
                            <RadioGroupItem
                              value={`${option.value}`}
                              className="sr-only"
                            />
                          </FormControl>
                          <FormLabel
                            className={cn(
                              "uppercase font-bold tracking-[0%]",
                              "text-[16px] leading-[24px]",
                              "md:text-[20px] md:leading-[25px]",
                              "after:absolute after:inset-0",
                              form.watch("value") == option.value
                                ? "text-[#f5f0e6]"
                                : "text-black"
                            )}
                          >
                            {option.label}
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="value"
              render={({field}) => (
                <FormItem>
                  <FormControl className="relative">
                    <div>
                      <Input
                        placeholder="Other amount"
                        {...field}
                        className="h-[55px] peer ps-6 pe-12 text-black py-[8px] text-[16px] leading-[24px] md:py-[12px] md:text-[20px] md:leading-[25px] w-full"
                        type="text"
                      />
                      <span className="text-muted-foreground pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-sm peer-disabled:opacity-50">
                        $
                      </span>
                      <span className="text-muted-foreground pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-sm peer-disabled:opacity-50">
                        CAD
                      </span>
                    </div>
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          <Button
            variant="primary"
            className="justify-self-start rounded-none uppercase"
            type="submit"
          >
            Donate now
          </Button>
          <div className="flex items-center justify-center gap-2">
            <LockIcon className="size-6 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {content.securePayment}
            </span>
          </div>
        </form>
      </Form>
    </>
  );
};
