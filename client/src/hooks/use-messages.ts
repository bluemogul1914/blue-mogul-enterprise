import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertMessage } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useCreateMessage() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertMessage) => {
      const res = await fetch(api.messages.create.path, {
        method: api.messages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        if (res.status === 429) {
          // Say what actually happened. "Failed to send" for a throttle sends
          // people to the phone for a problem that fixes itself in minutes.
          throw new Error("Too many requests just now — please try again in a few minutes, or call 346.309.5514.");
        }
        throw new Error("Failed to send message");
      }

      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent",
        description: "We've received your inquiry and will get back to you shortly.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
