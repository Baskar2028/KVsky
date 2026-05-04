import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
// import logo from "/logo.png";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

const OWNER_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER ;

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  date: z.string().min(1, "Select a booking date"),
  startTime: z.string().min(1, "Pick a start time"),
  endTime: z.string().min(1, "Pick an end time"),
  session: z.enum(["morning", "afternoon", "evening"]),
  paymentMethod: z.enum(["offline", "online"]),
});

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  turfName: string;
  slotLabel?: string;
  slotTime?: string;
  price?: number;
};

const BookingModal = ({ open, onOpenChange, turfName, slotLabel, slotTime, price }: Props) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [session, setSession] = useState<"morning" | "afternoon" | "evening">("morning");
  const [paymentMethod, setPaymentMethod] = useState<"offline" | "online">("offline");
  const [loading, setLoading] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const reset = () => {
    setName("");
    setPhone("");
    setDate("");
    setStartTime("");
    setEndTime("");
    setSession("morning");
    setPaymentMethod("offline");
  };

  const handleCancel = () => {
    reset();
    onOpenChange(false);
  };

  const handleBook = async () => {
    const result = schema.safeParse({
      name,
      phone,
      date,
      startTime,
      endTime,
      session,
      paymentMethod,
    });

    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    if (startTime >= endTime) {
      toast.error("End time must be later than start time.");
      return;
    }

    setLoading(true);
    const bookingTime = new Date();

    const { error } = await supabase.from("bookings").insert({
      name: result.data.name,
      phone: result.data.phone,
      turf_name: turfName,
      slot_label: slotLabel ?? null,
      slot_time: slotTime ?? null,
      price: price ?? null,
      booking_time: bookingTime.toISOString(),
      status: result.data.paymentMethod === "online" ? "Online Payment" : "Payment Offline",
    });

    setLoading(false);

    if (error) {
      toast.error("Booking failed. Please try again.");
      console.error(error);
      return;
    }

    const paymentText =
      result.data.paymentMethod === "online"
        ? "Online payment selected. Please pay at kvskyturf@icici."
        : "Offline payment selected.";

    const message =
      `New Turf Booking!\n\n` +
      `Name: ${result.data.name}\n` +
      `Phone: ${result.data.phone}\n` +
      `Turf: ${turfName}\n` +
      `Selected Slot: ${slotLabel ?? "Custom"} ${slotTime ?? ""}\n` +
      `Booking Date: ${result.data.date}\n` +
      `Session: ${result.data.session}\n` +
      `Start Time: ${result.data.startTime}\n` +
      `End Time: ${result.data.endTime}\n` +
      `Payment Method: ${result.data.paymentMethod === "online" ? "Online" : "Offline"}\n` +
      `${result.data.paymentMethod === "online" ? "UPI: kvskyturf@icici\n" : ""}` +
      `Status: ${result.data.paymentMethod === "online" ? "Online Payment" : "Payment Offline"}`;

    if (!OWNER_NUMBER) {
      toast.error("WhatsApp number not configured. Please contact support.");
      return;
    }

    window.open(
      `https://wa.me/${OWNER_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    toast.success("Booking ready to send to WhatsApp.");
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => (!o ? handleCancel() : onOpenChange(o))}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader className="flex flex-col items-center">
          {/* <img src={logo} alt="Logo" className="h-12 w-12 mb-3" /> */}
          <DialogTitle className="text-2xl">
            Book <span className="text-primary italic">{turfName}</span>
          </DialogTitle>
          <DialogDescription>
            {slotLabel ? `${slotLabel} • ${slotTime} • ₹${price}` : "Enter your booking details."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="bk-name">Name</Label>
            <Input
              id="bk-name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bk-phone">Mobile Number</Label>
            <Input
              id="bk-phone"
              type="tel"
              inputMode="numeric"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bk-date">Date</Label>
            <Input
              id="bk-date"
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bk-start">Start Time</Label>
              <Input
                id="bk-start"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bk-end">End Time</Label>
              <Input
                id="bk-end"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label>Session</Label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "morning", label: "Morning" },
                { value: "afternoon", label: "Afternoon" },
                { value: "evening", label: "Evening" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-2xl border transition-all p-3 text-center font-semibold ${
                    session === option.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary"
                  }`}
                >
                  <input
                    type="radio"
                    name="session"
                    value={option.value}
                    checked={session === option.value}
                    onChange={() => setSession(option.value as "morning" | "afternoon" | "evening")}
                    className="sr-only"
                    disabled={loading}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Label>Payment</Label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "offline", label: "Offline" },
                { value: "online", label: "Online" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-2xl border transition-all p-3 text-center font-semibold ${
                    paymentMethod === option.value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={paymentMethod === option.value}
                    onChange={() => setPaymentMethod(option.value as "offline" | "online")}
                    className="sr-only"
                    disabled={loading}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          {paymentMethod === "online" && (
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm text-primary">
              Make payment in this UPI ID <span className="font-semibold">8248745179-2@ybl</span>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="px-5 py-2.5 rounded-full border-2 border-border hover:bg-muted font-semibold transition-all"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleBook}
            disabled={loading}
            className="btn-red"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Booking...
              </>
            ) : (
              "Book Now"
            )}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
