import { Link } from 'react-router-dom';
import LegalDocument, { LegalSection } from '~/components/legal/legal-document.jsx';
import { PRIVACY_PATH } from '~/utils/routes';
import styles from '~/styles/legal.module.css';

const CookiePage = () => (
    <LegalDocument
        title="Cookie e dati nel browser"
        description="Elenco degli strumenti tecnici che PagaTu salva nel browser. Nessun cookie di profilazione."
        path="/cookie"
    >
        <LegalSection title="Cosa usa PagaTu">
            <p>
                PagaTu non usa cookie di profilazione, analytics o pubblicità.
                Non compare un banner di consenso perché gli strumenti sotto sono tecnici:
                servono a tenere la sessione, completare un invito o ricordare il reset della password.
                Il dettaglio del trattamento è nell&apos;<Link to={PRIVACY_PATH}>informativa privacy</Link>.
            </p>
        </LegalSection>

        <LegalSection title="Memoria locale">
            <div className={styles.tableWrap}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Dove</th>
                            <th>Durata</th>
                            <th>A cosa serve</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>pagatu_access</td>
                            <td>cookie HttpOnly</td>
                            <td>Fino al logout o alla scadenza della sessione</td>
                            <td>Sessione di accesso</td>
                        </tr>
                        <tr>
                            <td>user</td>
                            <td>localStorage</td>
                            <td>Fino al logout o alla cancellazione dei dati del sito</td>
                            <td>Nome utente ed email dell&apos;account connesso</td>
                        </tr>
                        <tr>
                            <td>email</td>
                            <td>localStorage</td>
                            <td>Fino al completamento del reset o alla cancellazione dei dati del sito</td>
                            <td>Email inserita nel recupero password</td>
                        </tr>
                        <tr>
                            <td>pendingInvitation</td>
                            <td>localStorage</td>
                            <td>Fino all&apos;esito dell&apos;invito o alla cancellazione dei dati del sito</td>
                            <td>Invito aperto prima del login</td>
                        </tr>
                        <tr>
                            <td>oauth_provider</td>
                            <td>sessionStorage</td>
                            <td>Fino alla chiusura della scheda</td>
                            <td>Provider scelto durante il ritorno dal login social</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </LegalSection>

        <LegalSection title="Service worker">
            <p>
                Nella build pubblicata, il service worker salva in cache i file dell&apos;interfaccia
                per riaprirla più in fretta. Non traccia la navigazione su altri siti.
                In sviluppo la registrazione viene rimossa.
            </p>
        </LegalSection>

        <LegalSection title="Servizi esterni">
            <p>
                Font e icone partono da PagaTu. Nessuna richiesta parte verso Google Fonts o verso una CDN di icone.
            </p>
            <p>
                Lo script di Google Identity Services viene scaricato solo dopo il click su «Accedi con Google».
                GitHub, Discord e Slack si aprono solo se premi il relativo pulsante: il browser va sul loro sito
                e torna su PagaTu con un codice di autorizzazione.
            </p>
        </LegalSection>

        <LegalSection title="Come li togli">
            <p>
                Dal browser puoi cancellare i dati del sito per questo dominio.
                Il logout rimuove il cookie di sessione e i dati utente. Chiudere la scheda svuota sessionStorage.
            </p>
        </LegalSection>
    </LegalDocument>
);

export default CookiePage;
