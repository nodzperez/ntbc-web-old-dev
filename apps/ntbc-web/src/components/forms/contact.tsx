"use client";

import {cn} from "@/lib/utils";
import {Form, FormControl, FormField, FormItem, FormMessage} from "../ui/form";
import {z} from "zod";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useCallback} from "react";
import {Input} from "../ui/input";
import {Textarea} from "../ui/textarea";
import {Button} from "../ui/button";

const formSchema = z.object({
  firstName: z
    .string()
    .min(2, {message: "First name must be at least 2 characters."}),
  lastName: z
    .string()
    .min(2, {message: "Last name must be at least 2 characters."}),
  email: z.email({message: "Please enter a valid email address."}),
  phone: z.string().optional(),
  message: z
    .string()
    .min(10, {message: "Message must be at least 10 characters."}),
});

export const ContactForm = () => {
  const contactFormInfo = [
    {label: "phone", value: "604-924-9771"},
    {label: "fax", value: "604-924-9772"},
    {label: "charitable#", value: "10808 9863 RR0001"},
    {label: "toll-free", value: "1-866-288-7878"},
    {label: "e-mail", value: "info@naturetrust.bc.ca"},
    {
      label: "address",
      value: "Suite 500\n888 Dunsmuir Street\nVancouver BC V6C 3K4",
    },
  ];

  const form = useForm<z.infer<typeof formSchema>>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(formSchema as any),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = useCallback((values: z.infer<typeof formSchema>) => {
    console.log(values);
  }, []);

  return (
    <div className={cn("grid gap-[40px]", "", "md:grid-cols-3 ")}>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={cn("grid", "gap-[20px]", "md:col-span-2 md:grid-cols-2")}
        >
          <FormField
            control={form.control}
            name="firstName"
            render={({field}) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="First Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({field}) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="Last Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({field}) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({field}) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="Phone number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({field}) => (
              <FormItem className="md:col-span-2">
                <FormControl>
                  <Textarea
                    placeholder="Your message..."
                    className="resize-none h-[218px] md:h-[281px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            variant="primary"
            className="justify-self-start rounded-none uppercase"
            type="submit"
          >
            Send Message
          </Button>
        </form>
      </Form>
      <div className="flex flex-col gap-[20px]">
        {contactFormInfo.map(({label, value}, index) => (
          <div
            key={`contact-form-key-${index}`}
            className="flex flex-col gap-[5px]"
          >
            <span
              className={cn(
                "font-sans font-semibold uppercase",
                "",
                "md:text-[15px] md:leading-[15px] md:tracking-[0%]"
              )}
            >
              {label}
            </span>
            <span
              className={cn(
                "font-sans font-black uppercase whitespace-pre-line",
                "",
                "md:text-[25px] md:leading-[25px] md:tracking-[3%]"
              )}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
