import { useEffect, useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import "./PayPalCheckout.scss";
import Header from "../Header/Header";

// Plan configuration (module-level so it's stable for hooks)
const PLAN_PRICES = {
  Basic: "9.99",
  Standard: "14.99",
  Premium: "19.99",
};

const PayPalCheckout = () => {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [plan, setPlan] = useState("Basic");
  const [loading, setLoading] = useState(true);
  const [paypalLoaded, setPaypalLoaded] = useState(false);
  const [error, setError] = useState(null);

  // Plan prices reference
  const planPrices = PLAN_PRICES;

  const isValidAmount = parseFloat(amount) > 0;

  // Load PayPal SDK
  useEffect(() => {
    const loadPayPalSDK = async () => {
      try {
        if (!import.meta.env.VITE_PAYPAL_CLIENT_ID) {
          throw new Error("PayPal client ID is missing");
        }

        if (!document.getElementById("paypal-sdk")) {
          const script = document.createElement("script");
          script.id = "paypal-sdk";
          script.src = `https://www.paypal.com/sdk/js?client-id=${
            import.meta.env.VITE_PAYPAL_CLIENT_ID
          }&currency=USD`;
          script.async = true;
          
          script.onload = () => {
            setPaypalLoaded(true);
            setLoading(false);
            setError(null);
          };
          
          script.onerror = () => {
            setLoading(false);
            setError("Failed to load PayPal SDK. Please refresh the page.");
            toast.error("Failed to load payment system");
          };
          
          document.body.appendChild(script);
        } else {
          setPaypalLoaded(true);
          setLoading(false);
        }
      } catch (err) {
        console.error("Error loading PayPal SDK:", err);
        setError("Failed to initialize payment system");
        setLoading(false);
        toast.error("Payment system unavailable");
      }
    };

  loadPayPalSDK();

    // Cleanup function
    return () => {
      const script = document.getElementById("paypal-sdk");
      if (script) {
        script.remove();
      }
    };
  }, []);

  // Update amount when plan changes
  useEffect(() => {
    setAmount(planPrices[plan] || "0");
  }, [plan, planPrices]);

  // Initialize PayPal buttons
  useEffect(() => {
    if (paypalLoaded && isValidAmount && window.paypal) {
      const container = document.getElementById("paypal-button-container");
      if (!container) return;

      // Clear previous buttons
      container.innerHTML = "";

      try {
        window.paypal.Buttons({
          style: {
            layout: "vertical",
            color: "blue",
            shape: "pill",
            label: "paypal",
            height: 50,
          },
          createOrder: (_data, actions) => {
            return actions.order.create({
              purchase_units: [
                {
                  amount: {
                    value: amount,
                    currency_code: "USD"
                  },
                  description: `${plan} Plan Subscription`,
                  ...(email && {
                    payer: {
                      email_address: email
                    }
                  })
                },
              ],
            });
          },
          onApprove: async (_data, actions) => {
            try {
              const order = await actions.order.capture();
              toast.success(
                `✅ Payment successful! Thank you, ${order.payer.name.given_name}`
              );
              
              // Here you would typically send the payment details to your backend
              console.log("Payment completed:", order);
              
            } catch (err) {
              console.error("Payment capture error:", err);
              toast.error("Payment verification failed. Please contact support.");
            }
          },
          onError: (err) => {
            console.error("PayPal Error:", err);
            setError("Payment processing failed");
            toast.error("Payment failed. Please try again.");
          },
          onCancel: () => {
            toast("Payment cancelled", { icon: "ℹ️" });
          },
        }).render("#paypal-button-container");
      } catch (err) {
        console.error("Error rendering PayPal buttons:", err);
        setError("Failed to initialize payment buttons");
      }
    }
  }, [paypalLoaded, amount, plan, email, isValidAmount]);

  const handlePlanChange = useCallback((e) => {
    setPlan(e.target.value);
  }, []);

  const handleEmailChange = useCallback((e) => {
    setEmail(e.target.value);
  }, []);

  return (
    <>
      <Header />
      <div className="paypal-page">
        <div className="paypal-box">
          <header className="paypal-header">
            <h2>💳 Checkout with PayPal</h2>
            <p>Securely pay for your subscription. Choose your plan and get started!</p>
          </header>

          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}

          <form className="checkout-form">
            <div className="form-group">
              <label htmlFor="email">Email (optional)</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email for receipt"
                value={email}
                onChange={handleEmailChange}
                aria-describedby="email-help"
              />
              <small id="email-help" className="info-text">
                We will send your receipt to this email
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="plan">Subscription Plan</label>
              <select 
                id="plan"
                value={plan} 
                onChange={handlePlanChange}
                aria-describedby="plan-help"
              >
                <option value="Basic">Basic - $9.99/month</option>
                <option value="Standard">Standard - $14.99/month</option>
                <option value="Premium">Premium - $19.99/month</option>
              </select>
              <small id="plan-help" className="info-text">
                Choose the plan that fits your needs
              </small>
            </div>

            <div className="form-group">
              <label htmlFor="amount">Amount (USD)</label>
              <input 
                id="amount"
                type="text" 
                value={`$${amount}`} 
                readOnly 
                aria-describedby="amount-help"
              />
              <small id="amount-help" className="info-text">
                Amount is based on your selected plan
              </small>
            </div>

            <div className="payment-section">
              {loading ? (
                <div className="loading-state">
                  <div className="loading-spinner"></div>
                  <p>Loading secure payment system...</p>
                </div>
              ) : isValidAmount && paypalLoaded ? (
                <div id="paypal-button-container" aria-live="polite"></div>
              ) : (
                <div className="error-state" role="alert">
                  <p>Unable to load payment options. Please refresh the page.</p>
                </div>
              )}
            </div>
          </form>

          <footer className="security-notice">
            <small>🔒 Your payment is secure and encrypted</small>
          </footer>
        </div>
      </div>
    </>
  );
};

export default PayPalCheckout;