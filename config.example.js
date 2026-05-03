/**
 * PayFast Configuration Template
 * 
 * SETUP INSTRUCTIONS:
 * 1. Copy this file and rename to: config.js
 * 2. Fill in your PayFast merchant details (obtained from PayFast dashboard)
 * 3. Keep config.js in .gitignore (do NOT commit credentials)
 * 4. Deploy with your actual credentials
 * 
 * PayFast Dashboard: https://www.payfast.co.za/
 */

const PAYFAST_CONFIG = {
    // ==========================================
    // MERCHANT DETAILS (Get from PayFast)
    // ==========================================
    
    /**
     * Your PayFast Merchant ID
     * Format: 6 digits
     * Example: "10000100"
     */
    merchantId: "YOUR_MERCHANT_ID_HERE",
    
    /**
     * Your PayFast Merchant Key
     * Format: Alphanumeric string
     * Example: "w94k2q8d1..."
     */
    merchantKey: "YOUR_MERCHANT_KEY_HERE",
    
    // ==========================================
    // ENVIRONMENT SETTINGS
    // ==========================================
    
    /**
     * Payment processing mode
     * Options: "sandbox" (testing) or "live" (production)
     * Use "sandbox" during development
     */
    environment: "sandbox", // Change to "live" for production
    
    // ==========================================
    // PAYMENT SETTINGS
    // ==========================================
    
    /**
     * Payment method identification
     * This helps track payments in your system
     */
    paymentMethod: "payfast",
    
    /**
     * Currency for transactions
     * South African Rand
     */
    currency: "ZAR",
    
    /**
     * Webhook URL for payment notifications
     * Will receive payment confirmation/failure
     * NOTE: Must be publicly accessible URL
     * Example: "https://yourdomain.com/webhooks/payfast"
     */
    webhookUrl: "https://YOUR_DOMAIN.com/webhooks/payfast",
    
    /**
     * Return URLs after payment
     * Redirect customer after payment success/failure
     */
    returnUrls: {
        success: "https://YOUR_DOMAIN.com/success.html",
        failed: "https://YOUR_DOMAIN.com/failed.html",
        cancel: "https://YOUR_DOMAIN.com/cancelled.html"
    },
    
    // ==========================================
    // API ENDPOINTS
    // ==========================================
    
    /**
     * PayFast API endpoints (Do NOT modify)
     */
    endpoints: {
        sandbox: "https://sandbox.payfast.co.za/eng/process",
        live: "https://www.payfast.co.za/eng/process",
        validation: {
            sandbox: "https://sandbox.payfast.co.za/eng/query/validate",
            live: "https://www.payfast.co.za/eng/query/validate"
        }
    },
    
    // ==========================================
    // SECURITY SETTINGS (Do NOT modify)
    // ==========================================
    
    /**
     * Passphrase for signature generation
     * Create a secure passphrase in PayFast settings
     * Leave empty if not using
     */
    passPhrase: "",
    
    /**
     * Enable signature validation
     * Recommended: true (for security)
     */
    validateSignature: true
};

/**
 * Helper function to get the correct API endpoint
 * @returns {string} The appropriate PayFast URL
 */
function getPayFastEndpoint() {
    if (PAYFAST_CONFIG.environment === "sandbox") {
        return PAYFAST_CONFIG.endpoints.sandbox;
    }
    return PAYFAST_CONFIG.endpoints.live;
}

/**
 * Helper function to get the correct validation endpoint
 * @returns {string} The appropriate validation URL
 */
function getPayFastValidationEndpoint() {
    if (PAYFAST_CONFIG.environment === "sandbox") {
        return PAYFAST_CONFIG.endpoints.validation.sandbox;
    }
    return PAYFAST_CONFIG.endpoints.validation.live;
}

/**
 * Validate that all required configuration is set
 * @returns {Object} {isValid: boolean, errors: array}
 */
function validatePayFastConfig() {
    const errors = [];
    
    if (!PAYFAST_CONFIG.merchantId || PAYFAST_CONFIG.merchantId.includes("YOUR_")) {
        errors.push("Merchant ID not configured");
    }
    
    if (!PAYFAST_CONFIG.merchantKey || PAYFAST_CONFIG.merchantKey.includes("YOUR_")) {
        errors.push("Merchant Key not configured");
    }
    
    if (!PAYFAST_CONFIG.returnUrls.success.includes("https://")) {
        errors.push("Success return URL not properly configured");
    }
    
    if (!PAYFAST_CONFIG.webhookUrl.includes("https://")) {
        errors.push("Webhook URL not properly configured");
    }
    
    return {
        isValid: errors.length === 0,
        errors: errors
    };
}
