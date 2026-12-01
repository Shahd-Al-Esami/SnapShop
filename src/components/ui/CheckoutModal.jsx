// src/components/ui/CheckoutModal.jsx
import { useEffect, useState } from "react";
import { useSmoothOverlay } from "../../hooks/useSmoothOverlay";
import Button from "./Button";

const LEBANON_REGIONS = [
  "Beirut",
  "Mount Lebanon",
  "North Lebanon",
  "South Lebanon",
  "Bekaa",
  "Baalbek-Hermel",
  "Nabatieh",
];

function validateCheckoutForm({ customerName, phone, region, address }) {
  const errors = {};

  const cleanName = customerName.trim();
  if (!cleanName) {
    errors.customerName = "Full name is required.";
  } else if (cleanName.length < 2) {
    errors.customerName = "Please enter at least 2 characters.";
  }

  const cleanPhone = phone.trim();
  const digitsOnly = cleanPhone.replace(/\D/g, "");
  if (!cleanPhone) {
    errors.phone = "Phone or WhatsApp number is required.";
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = "Enter a valid phone or WhatsApp number (e.g. +961 70 123 456).";
  }

  if (!region || !LEBANON_REGIONS.includes(region)) {
    errors.region = "Please select a valid region in Lebanon.";
  }

  const cleanAddress = address.trim();
  if (!cleanAddress) {
    errors.address = "Street and building details are required.";
  } else if (cleanAddress.length < 5) {
    errors.address = "Please enter more address details (at least 5 characters).";
  }

  return errors;
}

export default function CheckoutModal({
  isOpen,
  items = [],
  subtotal = 0,
  onClose,
  onOrderSuccess,
}) {
  const { shouldRender, isVisible } = useSmoothOverlay(isOpen, 300);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState("Beirut");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!shouldRender) return null;

  const totalItemsCount = items.reduce(
    (sum, item) => sum + Number(item.quantity || 1),
    0
  );

  const markTouchedAndValidate = (fieldName, nextValues) => {
    const nextTouched = { ...touched, [fieldName]: true };
    setTouched(nextTouched);
    setErrors(validateCheckoutForm(nextValues));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentValues = { customerName, phone, region, address };
    const validationErrors = validateCheckoutForm(currentValues);

    setTouched({
      customerName: true,
      phone: true,
      region: true,
      address: true,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const orderId = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    const orderSummary = {
      orderId,
      customerName: customerName.trim(),
      phone: phone.trim(),
      region,
      address: address.trim(),
      notes: notes.trim(),
      items,
      subtotal: Number(subtotal || 0),
      paymentMethod: "Cash on Delivery (USD $)",
      deliveryWindow: "2–5 Days Across Lebanon",
    };

    setSubmittedOrder(orderSummary);
    onOrderSuccess?.(orderSummary);
  };

  const handleClose = () => {
    setSubmittedOrder(null);
    onClose?.();
  };

  const handleFinishAndReset = () => {
    setSubmittedOrder(null);
    setCustomerName("");
    setPhone("");
    setRegion("Beirut");
    setAddress("");
    setNotes("");
    setErrors({});
    setTouched({});
    onClose?.();
  };

  const inputClass = (fieldName) =>
    `mt-1 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1A1A1A] transition-colors focus:outline-none ${
      touched[fieldName] && errors[fieldName]
        ? "border-[#B84A68] ring-2 ring-[#B84A68]/20 focus:border-[#B84A68]"
        : "border-[#1A1A1A]/15 focus:border-[#1A1A1A]"
    }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cash on Delivery Checkout"
      onClick={handleClose}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/65 p-3 backdrop-blur-xs transition-opacity duration-300 ease-in-out sm:p-6 ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#1A1A1A]/10 bg-[#FAF8F5] p-5 shadow-2xl transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:p-7 ${
          isVisible
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-95 translate-y-2.5 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close checkout"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1A1A1A]/10 bg-white text-sm font-bold text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A] hover:text-[#FBD511]"
        >
          ✕
        </button>

        {submittedOrder ? (
          <div className="py-3 text-center">
            <span className="inline-block rounded-full bg-[#FBD511] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1A1A1A]">
              Order Confirmed • COD
            </span>

            <h2 className="mt-3 font-serif text-2xl font-bold text-[#1A1A1A]">
              Thank you, {submittedOrder.customerName}
            </h2>

            <p className="mt-1 text-xs text-[#6B6B6B]">
              Order Reference:{" "}
              <strong className="text-[#1A1A1A]">{submittedOrder.orderId}</strong>
            </p>

            <div className="mt-5 space-y-2.5 rounded-2xl border border-[#1A1A1A]/10 bg-white p-4 text-left text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#6B6B6B]">Amount Due (USD $):</span>
                <span className="text-sm font-black text-[#B84A68]">
                  ${submittedOrder.subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-[#6B6B6B]">Delivery Address:</span>
                <span className="text-right font-bold text-[#1A1A1A]">
                  {submittedOrder.region} • {submittedOrder.address}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#6B6B6B]">Phone / WhatsApp:</span>
                <span className="font-bold text-[#1A1A1A]">
                  {submittedOrder.phone}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[#6B6B6B]">Delivery Time:</span>
                <span className="font-bold text-[#1A1A1A]">
                  2–5 Days Across Lebanon
                </span>
              </div>
            </div>

            <Button
              type="button"
              size="md"
              onClick={handleFinishAndReset}
              className="mt-6 w-full !rounded-full !bg-[#1A1A1A] !py-3 !text-xs !font-extrabold !text-white hover:!bg-[#FBD511] hover:!text-[#1A1A1A]"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B84A68]">
                Snapaholicshop • Lebanon
              </p>
              <h2 className="mt-1 font-serif text-xl font-bold text-[#1A1A1A] sm:text-2xl">
                Cash on Delivery Checkout
              </h2>
              <p className="mt-1 text-xs text-[#6B6B6B]">
                Pay in USD ($) upon delivery • 2–5 days delivery across Lebanon.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#1A1A1A]">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setCustomerName(nextVal);
                    if (touched.customerName) {
                      setErrors(
                        validateCheckoutForm({
                          customerName: nextVal,
                          phone,
                          region,
                          address,
                        })
                      );
                    }
                  }}
                  onBlur={() =>
                    markTouchedAndValidate("customerName", {
                      customerName,
                      phone,
                      region,
                      address,
                    })
                  }
                  placeholder="Nour Haddad"
                  className={inputClass("customerName")}
                />
                {touched.customerName && errors.customerName && (
                  <p className="mt-1 text-[11px] font-semibold text-[#B84A68]">
                    {errors.customerName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1A1A]">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setPhone(nextVal);
                    if (touched.phone) {
                      setErrors(
                        validateCheckoutForm({
                          customerName,
                          phone: nextVal,
                          region,
                          address,
                        })
                      );
                    }
                  }}
                  onBlur={() =>
                    markTouchedAndValidate("phone", {
                      customerName,
                      phone,
                      region,
                      address,
                    })
                  }
                  placeholder="+961 70 123 456"
                  className={inputClass("phone")}
                />
                {touched.phone && errors.phone && (
                  <p className="mt-1 text-[11px] font-semibold text-[#B84A68]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-[#1A1A1A]">
                  Region in Lebanon *
                </label>
                <select
                  value={region}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setRegion(nextVal);
                    markTouchedAndValidate("region", {
                      customerName,
                      phone,
                      region: nextVal,
                      address,
                    });
                  }}
                  className={inputClass("region")}
                >
                  {LEBANON_REGIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg}
                    </option>
                  ))}
                </select>
                {touched.region && errors.region && (
                  <p className="mt-1 text-[11px] font-semibold text-[#B84A68]">
                    {errors.region}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A1A1A]">
                  Street / Building Details *
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    setAddress(nextVal);
                    if (touched.address) {
                      setErrors(
                        validateCheckoutForm({
                          customerName,
                          phone,
                          region,
                          address: nextVal,
                        })
                      );
                    }
                  }}
                  onBlur={() =>
                    markTouchedAndValidate("address", {
                      customerName,
                      phone,
                      region,
                      address,
                    })
                  }
                  placeholder="Achrafieh, Building, Floor"
                  className={inputClass("address")}
                />
                {touched.address && errors.address && (
                  <p className="mt-1 text-[11px] font-semibold text-[#B84A68]">
                    {errors.address}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#1A1A1A]">
                Delivery Notes (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Call before arrival or preferred time"
                className="mt-1 w-full rounded-xl border border-[#1A1A1A]/15 bg-white px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none"
              />
            </div>

            <div className="rounded-2xl border border-[#1A1A1A]/10 bg-white p-4">
              <div className="flex items-center justify-between text-xs text-[#6B6B6B]">
                <span>Total Items</span>
                <span className="font-bold text-[#1A1A1A]">
                  {totalItemsCount}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-[#1A1A1A]/10 pt-2.5">
                <span className="text-sm font-bold text-[#1A1A1A]">
                  Total to Pay on Delivery (USD $)
                </span>
                <span className="text-lg font-black text-[#B84A68]">
                  ${Number(subtotal || 0).toFixed(2)}
                </span>
              </div>
            </div>

            <Button
              type="submit"
              size="md"
              className="w-full !rounded-full !bg-[#1A1A1A] !py-3.5 !text-xs !font-extrabold uppercase tracking-wider !text-white hover:!bg-[#FBD511] hover:!text-[#1A1A1A]"
            >
              Confirm Order • ${Number(subtotal || 0).toFixed(2)} (COD)
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}