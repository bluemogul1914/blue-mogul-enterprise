import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, serviceOptions, type InsertMessage } from "@shared/schema";
import { useCreateMessage } from "@/hooks/use-messages";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const details = [
  { label: "Phone", value: "346.309.5514", href: "tel:+13463095514", note: "Mon–Fri, 8am–6pm CT" },
  { label: "Email", value: "contact@bluemogul.biz", href: "mailto:contact@bluemogul.biz", note: "Answered within 4 business hours" },
  { label: "Office", value: "801 Travis St, Houston, TX 77002", href: null, note: "Serving TX, LA and NC" },
  { label: "Private cloud demo", value: "nextcloud.bluemogul.biz", href: "https://nextcloud.bluemogul.biz/", note: "Try the environment live" },
];

export default function Contact() {
  const { mutate: sendMessage, isPending } = useCreateMessage();

  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      service: undefined,
      message: "",
    },
  });

  const onSubmit = (data: InsertMessage) => {
    sendMessage(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  };

  return (
    <>
      <header className="border-b border-border">
        <div className="container-padding pt-[68px]">
          <div className="max-w-[62ch] py-16 lg:py-20">
            <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[3rem]">
              Contact
            </h1>
            <p className="mt-5 text-[17px] leading-[1.65] text-muted-foreground">
              Tell us what is going on and we will tell you what we would do about it. Veteran-owned,
              Houston-based, and old-fashioned about answering the phone.
            </p>
          </div>
        </div>
      </header>

      <div className="container-padding py-14 lg:py-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">

          <section aria-labelledby="direct-heading">
            <h2
              id="direct-heading"
              className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground"
            >
              Reach us directly
            </h2>

            <dl className="mt-5 border-t border-border">
              {details.map((item) => (
                <div key={item.label} className="border-b border-border py-4">
                  <dt className="text-[13px] text-muted-foreground">{item.label}</dt>
                  <dd className="mt-1 text-[16px] font-medium text-foreground">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="tabular transition-colors hover:text-primary"
                        {...(item.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="tabular">{item.value}</span>
                    )}
                  </dd>
                  <p className="mt-1 text-[13px] text-muted-foreground">{item.note}</p>
                </div>
              ))}
            </dl>

            <p className="mt-6 max-w-[52ch] text-[14px] leading-relaxed text-muted-foreground">
              Already a client with an urgent issue? Use the chat button and choose technical
              support — it goes to the same queue as your tickets.
            </p>
          </section>

          <section aria-labelledby="form-heading" className="rounded-lg border border-border p-6 sm:p-8">
            <h2 id="form-heading" className="text-[17px] font-semibold text-foreground">
              Send a message
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
              One of our specialists replies during business hours.
            </p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="john@company.com"
                            {...field}
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>What is this about?</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-service">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="z-50">
                          {serviceOptions.map((service) => (
                            <SelectItem
                              key={service}
                              value={service}
                              data-testid={`option-${service.toLowerCase().replace(/\s+/g, "-")}`}
                            >
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="How can we help?"
                          className="min-h-[150px] resize-none"
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isPending}
                  data-testid="button-submit"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Send message"
                  )}
                </Button>
              </form>
            </Form>
          </section>
        </div>
      </div>
    </>
  );
}
