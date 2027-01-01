import { Link } from 'react-router-dom';
import LegalDocument, { LegalSection } from '~/components/legal/legal-document.jsx';
import { LEGAL, legalAddress } from '~/content/legalIdentity';
import { LEGAL_NOTICE_PATH, PRIVACY_PATH } from '~/utils/routes';

const TermsPage = () => (
    <LegalDocument
        title="Condizioni d'uso"
        description="Condizioni d'uso di PagaTu: account, età minima, gruppi, pagamenti del caffè e limiti del servizio in sviluppo."
        path="/termini"
    >
        <LegalSection title="Il servizio">
            <p>
                PagaTu è un&apos;applicazione per organizzare gruppi, turni e il registro di chi paga il caffè.
                Non è un istituto di pagamento e non sposta denaro.
                I link Satispay, Revolut, PayPal o PostePay che inserisci restano servizi di quei fornitori:
                PagaTu li mostra ai membri del gruppo e non esegue il rimborso.
            </p>
        </LegalSection>

        <LegalSection title="Fase di sviluppo">
            <p>
                Il servizio è in sviluppo, sull&apos;infrastruttura del titolare, e non è ancora un servizio cloud pubblico.
                Funzioni, dati e disponibilità possono cambiare. L&apos;ambiente di sviluppo può essere azzerato.
                Non usare PagaTu come unico registro di un debito finché il servizio non è rilasciato.
            </p>
        </LegalSection>

        <LegalSection title="Account">
            <p>
                Per registrarti devi avere almeno 14 anni e accettare queste condizioni insieme
                all&apos;<Link to={PRIVACY_PATH}>informativa privacy</Link>.
                Lo stesso vale se crei l&apos;account con Google, GitHub, Discord o Slack.
            </p>
            <p>
                I dati dell&apos;account devono essere tuoi. Le credenziali restano personali.
                Puoi chiedere la chiusura dell&apos;account a{' '}
                <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>.
            </p>
        </LegalSection>

        <LegalSection title="Gruppi e inviti">
            <p>
                Sei responsabile dei gruppi che crei e degli inviti che mandi.
                Il link di invito contiene username, nome del gruppo e identificativo dell&apos;invito:
                va inviato solo alla persona interessata.
            </p>
            <p>
                Nei gruppi si registrano turni e pagamenti dichiarati dagli utenti.
                PagaTu non verifica che il denaro sia stato davvero versato.
            </p>
        </LegalSection>

        <LegalSection title="Uso ammesso">
            <ul>
                <li>Un account per persona.</li>
                <li>Niente tentativi di accesso ad account o gruppi altrui.</li>
                <li>Niente caricamento di dati di cui non puoi disporre, inclusi i link di pagamento di un&apos;altra persona.</li>
            </ul>
        </LegalSection>

        <LegalSection title="Proprietà">
            <p>
                Il nome PagaTu, i testi dell&apos;interfaccia e il marchio restano del titolare.
                Il codice sorgente pubblicato su GitHub è rilasciato con licenza MIT:
                quella licenza riguarda il codice, non il diritto di presentarsi come il servizio PagaTu.
            </p>
        </LegalSection>

        <LegalSection title="Disponibilità">
            <p>
                Il servizio è fornito nello stato in cui si trova durante lo sviluppo.
                Il titolare non promette continuità, assenza di errori o conservazione dei dati
                oltre quanto scritto nell&apos;informativa privacy.
            </p>
        </LegalSection>

        <LegalSection title="Legge e contatti">
            <p>
                Si applica la legge italiana. Se usi PagaTu come consumatore, resta il foro previsto
                dalle norme a tua tutela. Negli altri casi il foro è quello di Napoli.
            </p>
            <p>
                Titolare: {LEGAL.controllerName}, {legalAddress()}. Email:{' '}
                <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>.
                Altri estremi nelle <Link to={LEGAL_NOTICE_PATH}>note legali</Link>.
            </p>
        </LegalSection>
    </LegalDocument>
);

export default TermsPage;
