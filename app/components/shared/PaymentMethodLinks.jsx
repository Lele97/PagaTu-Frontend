import expansionStyles from '~/styles/expansion.module.css';

const safeHref = (value) => {
    if (!value || typeof value !== 'string') return '';
    try {
        const url = new URL(value);
        if (url.protocol === 'http:' || url.protocol === 'https:') return url.toString();
    } catch {
        return '';
    }
    return '';
};

const SatispayLogo = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#E30613" />
        <path d="M7 8.2h10v2.1H9.4v1.5H16v2.1H9.4V16H7V8.2z" fill="#fff" />
    </svg>
);

const RevolutLogo = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#0666EB" />
        <path d="M8 7h5.2c2.2 0 3.6 1.3 3.6 3.2 0 1.5-.8 2.6-2.2 3l2.6 3.8h-2.5l-2.4-3.5H10.2V17H8V7zm2.2 1.8v3.1h2.7c1 0 1.6-.5 1.6-1.5s-.6-1.6-1.6-1.6h-2.7z" fill="#fff" />
    </svg>
);

const PaypalLogo = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#003087" />
        <path d="M9.1 17.5 10 12h2.3c2.3 0 3.7-1.2 4-3.2.3-1.8-.8-2.8-3-2.8H9.6L8.2 17.5h.9zm1.6-7.3h1.5c.9 0 1.4.4 1.3 1.2-.1.8-.7 1.2-1.6 1.2h-1.5l.3-2.4z" fill="#009CDE" />
        <path d="M11.2 18.2 12 13.4h2.1c2.1 0 3.4-1.1 3.7-2.9.1-.6 0-1.1-.2-1.5.7.5 1 1.3.8 2.4-.3 2.1-1.9 3.3-4.1 3.3h-1.3l-.6 3.5h-1.2z" fill="#fff" />
    </svg>
);

const PostepayLogo = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="#FFCC00" />
        <rect x="4.5" y="7.5" width="15" height="9" rx="1.5" fill="#003DA5" />
        <rect x="6" y="10" width="5" height="1.4" rx="0.4" fill="#FFCC00" />
    </svg>
);

export const PAYMENT_METHODS = [
    { key: 'satispayLink', debtKey: 'creditorSatispayLink', label: 'Satispay', Logo: SatispayLogo },
    { key: 'revolutLink', debtKey: 'creditorRevolutLink', label: 'Revolut', Logo: RevolutLogo },
    { key: 'paypalLink', debtKey: 'creditorPaypalLink', label: 'PayPal', Logo: PaypalLogo },
    { key: 'postepayLink', debtKey: 'creditorPostepayLink', label: 'PostePay', Logo: PostepayLogo },
];

const PaymentMethodLinks = ({ source, fromDebt = false }) => {
    if (!source) return null;
    const links = PAYMENT_METHODS
        .map((method) => ({
            ...method,
            href: safeHref(source[fromDebt ? method.debtKey : method.key]),
        }))
        .filter((method) => method.href);

    if (!links.length) return null;

    return (
        <div className={expansionStyles.payLinks}>
            {links.map((method) => (
                <a
                    key={method.key}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={expansionStyles.payLinkBtn}
                    onClick={(e) => e.stopPropagation()}
                >
                    <method.Logo /> {method.label}
                </a>
            ))}
        </div>
    );
};

export default PaymentMethodLinks;
