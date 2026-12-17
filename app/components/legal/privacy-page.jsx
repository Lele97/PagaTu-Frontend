import { Link } from 'react-router-dom';
import LegalDocument, { LegalSection } from '~/components/legal/legal-document.jsx';
import { LEGAL, legalAddress } from '~/content/legalIdentity';
import { COOKIE_PATH, LEGAL_NOTICE_PATH } from '~/utils/routes';

const PrivacyPage = () => (
    <LegalDocument
        title="Informativa privacy"
        description="Informativa sul trattamento dei dati personali di PagaTu: titolare, dati raccolti, finalità e diritti."
        path="/privacy"
    >
        <LegalSection title="Titolare del trattamento">
            <p>
                Il titolare è {LEGAL.controllerName}, {legalAddress()}.
                Per privacy, accesso ai dati e cancellazione dell&apos;account scrivi a{' '}
                <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>.
                Gli estremi completi sono nelle <Link to={LEGAL_NOTICE_PATH}>note legali</Link>.
            </p>
        </LegalSection>

        <LegalSection title="Stato del servizio">
            <p>
                PagaTu è in fase di sviluppo e non è ospitato su un cloud pubblico.
                I dati sono trattati sull&apos;infrastruttura di sviluppo del titolare.
                Prima di un rilascio pubblico questa pagina indicherà il fornitore di hosting
                e il luogo dei server.
            </p>
        </LegalSection>

        <LegalSection title="Dati trattati">
            <ul>
                <li>Account: username, email, password, nome, cognome e data di nascita.</li>
                <li>Profilo: avatar, preferenza sui promemoria email, link Satispay o Revolut se li inserisci.</li>
                <li>Attività nell&apos;app: gruppi, inviti, turni e pagamenti del caffè che registri.</li>
                <li>
                    Accesso con un provider, solo se lo scegli tu: identificativo, nome ed email
                    restituiti da Google, GitHub, Discord o Slack.
                </li>
                <li>
                    Dati tecnici di sessione nel browser, descritti nella <Link to={COOKIE_PATH}>pagina cookie</Link>.
                </li>
            </ul>
            <p>
                La password viene inviata al server per creare o verificare l&apos;account.
                Il browser conserva un token di sessione, non la password.
            </p>
        </LegalSection>

        <LegalSection title="Perché li usiamo">
            <ul>
                <li>Creare l&apos;account e farti entrare.</li>
                <li>Gestire gruppi, turni, inviti e il registro di chi ha pagato il caffè.</li>
                <li>Inviare l&apos;email di verifica e, se la preferenza è attiva, il promemoria del turno.</li>
                <li>Rispondere alle richieste inviate a {LEGAL.supportEmail}.</li>
                <li>Impedire l&apos;iscrizione a chi ha meno di 14 anni.</li>
            </ul>
            <p>
                La base del trattamento è la tua richiesta di usare il servizio.
                I promemoria email si spengono dalle impostazioni dell&apos;account.
                I link Satispay e Revolut sono visibili ai membri del gruppo, come indicato in quella schermata.
            </p>
        </LegalSection>

        <LegalSection title="Per quanto tempo">
            <p>
                I tempi di conservazione non sono ancora definiti.
                In questa fase i dati restano nell&apos;ambiente di sviluppo finché il titolare non li cancella
                o non azzera quell&apos;ambiente. Prima del rilascio pubblico questa pagina indicherà
                periodi distinti per account, inviti e log.
            </p>
            <p>
                Puoi chiedere la cancellazione o una copia dei dati scrivendo a{' '}
                <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>.
                Nell&apos;app non c&apos;è ancora un pulsante automatico per queste due operazioni.
            </p>
        </LegalSection>

        <LegalSection title="Chi li riceve">
            <p>
                I dati non sono venduti e non sono inviati a una rete pubblicitaria.
                In questa fase non c&apos;è un responsabile del trattamento su cloud.
            </p>
            <p>
                Google, GitHub, Discord e Slack ricevono dati solo se avvii tu l&apos;accesso con quel provider.
                Il loro trattamento è regolato dalle informative di quel servizio.
                I font e le icone sono serviti da PagaTu: la pagina non contatta Google Fonts né una CDN di icone.
            </p>
        </LegalSection>

        <LegalSection title="Trasferimenti fuori dallo Spazio economico europeo">
            <p>
                L&apos;infrastruttura di sviluppo è quella del titolare.
                Se entri con Google, GitHub, Discord o Slack, quel fornitore può trattare i dati del login
                anche fuori dallo Spazio economico europeo, secondo le proprie condizioni.
            </p>
        </LegalSection>

        <LegalSection title="Età">
            <p>
                PagaTu non è rivolto a chi ha meno di 14 anni. La registrazione con una data di nascita
                sotto questa soglia viene rifiutata.
            </p>
        </LegalSection>

        <LegalSection title="Diritti">
            <p>
                Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità e opposizione
                scrivendo a <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>.
                Puoi proporre reclamo al Garante per la protezione dei dati personali
                (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">garanteprivacy.it</a>).
            </p>
        </LegalSection>

    </LegalDocument>
);

export default PrivacyPage;
