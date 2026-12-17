import { Link } from 'react-router-dom';
import LegalDocument, { LegalSection } from '~/components/legal/legal-document.jsx';
import { LEGAL, legalAddress } from '~/content/legalIdentity';
import { PRIVACY_PATH } from '~/utils/routes';

const LegalNoticePage = () => (
    <LegalDocument
        title="Note legali"
        description="Note legali di PagaTu: prestatore del servizio, indirizzo, contatti e stato di sviluppo."
        path="/note-legali"
    >
        <LegalSection title="Prestatore">
            <p>
                {LEGAL.controllerName}, persona fisica.
                <br />
                {legalAddress()}.
            </p>
            <p>
                {LEGAL.controllerName} non è titolare di partita IVA.
                PEC: <a href={`mailto:${LEGAL.pec}`}>{LEGAL.pec}</a>.
            </p>
        </LegalSection>

        <LegalSection title="Servizio">
            <p>
                {LEGAL.serviceName} ({LEGAL.siteUrl}) è un&apos;applicazione web per i turni del caffè in gruppo.
                È in fase di sviluppo e non è ospitata su un cloud pubblico.
                Il trattamento dei dati è descritto nell&apos;<Link to={PRIVACY_PATH}>informativa privacy</Link>.
            </p>
        </LegalSection>

        <LegalSection title="Contatti">
            <p>
                Supporto e richieste degli utenti:{' '}
                <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>.
                Comunicazioni formali alla PEC{' '}
                <a href={`mailto:${LEGAL.pec}`}>{LEGAL.pec}</a>.
            </p>
        </LegalSection>

        <LegalSection title="Codice e contenuti">
            <p>
                I testi di queste pagine, il nome {LEGAL.serviceName} e l&apos;interfaccia pubblicata
                sono del titolare. Il codice sorgente reso pubblico su GitHub è sotto licenza MIT,
                con copyright {LEGAL.controllerName}.
            </p>
        </LegalSection>
    </LegalDocument>
);

export default LegalNoticePage;
