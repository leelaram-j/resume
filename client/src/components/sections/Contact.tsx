import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { contactInfo, personalInfo } from "@/lib/constants";
import { theme } from "@/lib/theme";
import { assetUrl } from "@/lib/utils";
import { motion } from "framer-motion";

const FORMSPREE_URL = "https://formspree.io/f/xyejonpa";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters" }),
  message: z.string().min(10, { message: "Message must be at least 10 characters" }),
});

const Contact: React.FC = () => {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Formspree error");
      toast({ title: "Message sent!", description: "Thank you for reaching out. I'll get back to you soon." });
      form.reset();
    } catch (error) {
      toast({ title: "Error sending message", description: "Please try again later.", variant: "destructive" });
    }
  }

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-heading font-bold text-neutral-800 mb-4">Get In Touch</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">Feel free to reach out for collaborations or just a friendly hello.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="rounded-lg p-8 shadow-sm"
            style={{ backgroundColor: theme.heroBg }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-heading font-semibold mb-6 text-neutral-800">Send Me a Message</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-700 font-medium">Name</FormLabel>
                    <FormControl><Input placeholder="Your Name" className="w-full px-4 py-3 border border-neutral-300 rounded-md" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-700 font-medium">Email</FormLabel>
                    <FormControl><Input placeholder="your.email@example.com" className="w-full px-4 py-3 border border-neutral-300 rounded-md" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="subject" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-700 font-medium">Subject</FormLabel>
                    <FormControl><Input placeholder="What is this regarding?" className="w-full px-4 py-3 border border-neutral-300 rounded-md" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="message" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-700 font-medium">Message</FormLabel>
                    <FormControl><Textarea placeholder="Your message here..." className="w-full px-4 py-3 border border-neutral-300 rounded-md min-h-[120px]" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="w-full py-3 mt-2 text-white rounded-md font-medium transition-colors"
                  style={{ backgroundColor: theme.primary }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = theme.primaryHover)}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = theme.primary)}
                >
                  {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </Form>
          </motion.div>

          {/* Contact Information */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <h3 className="text-2xl font-heading font-semibold mb-6 text-neutral-800">Contact Information</h3>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="rounded-full w-10 h-10 flex items-center justify-center text-white mr-4 mt-1 flex-shrink-0" style={{ backgroundColor: theme.primary }}>
                  <i className="fas fa-envelope"></i>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-800 mb-1">Email</h4>
                  <a href={`mailto:${contactInfo.email}`} className="hover:underline" style={{ color: theme.primary }}>{contactInfo.email}</a>
                  <p className="text-neutral-500 text-sm mt-1">I'll respond as soon as possible</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="rounded-full w-10 h-10 flex items-center justify-center text-white mr-4 mt-1 flex-shrink-0" style={{ backgroundColor: theme.primary }}>
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-800 mb-1">Location</h4>
                  <p className="text-neutral-600">{contactInfo.location}</p>
                  <p className="text-neutral-500 text-sm mt-1">Open to relocation if needed</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="rounded-full w-10 h-10 flex items-center justify-center text-white mr-4 mt-1 flex-shrink-0" style={{ backgroundColor: theme.primary }}>
                  <i className="fas fa-phone-alt"></i>
                </div>
                <div>
                  <h4 className="font-medium text-neutral-800 mb-1">Phone</h4>
                  <a href={`tel:${contactInfo.phone}`} className="hover:underline" style={{ color: theme.primary }}>{contactInfo.phone}</a>
                  <p className="text-neutral-500 text-sm mt-1">Mon-Fri, 9AM-7PM IST</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="font-medium text-neutral-800 mb-4">Connect with me</h4>
              <div className="flex space-x-4">
                <a href={contactInfo.socialLinks.linkedin} className="bg-[#0077B5] text-white rounded-full w-10 h-10 flex items-center justify-center hover:opacity-80 transition-opacity" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href={contactInfo.socialLinks.github} className="bg-neutral-800 text-white rounded-full w-10 h-10 flex items-center justify-center hover:opacity-80 transition-opacity" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github"></i>
                </a>
              </div>
            </div>

            <div className="mt-12">
              <a
                href={assetUrl(personalInfo.resumeLink)}
                className="inline-flex items-center text-white py-3 px-6 rounded-md transition-colors shadow-sm font-medium"
                style={{ backgroundColor: theme.primary }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = theme.primaryHover)}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = theme.primary)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fas fa-download mr-2"></i> Download Full Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
