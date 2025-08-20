import { Cucumber } from './cucumber';
import { config } from 'dotenv';
config({ path: 'playwright.env' });

class Tools {
    static getDate(includeTime: boolean): string {
        const now = new Date();

        if (includeTime) {
            const optionsWithTime: Intl.DateTimeFormatOptions = {
                year: 'numeric',
                month: 'short',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                timeZone: 'America/Lima',
                hour12: false
            };

            const formatter = new Intl.DateTimeFormat('en-GB', optionsWithTime);
            let formattedDate = formatter.format(now);

            // Ajustar el formato para que coincida con "dd/MMM/yyyy HH:mm"
            const [date, time] = formattedDate.split(', ');
            const [day, month, year] = date.split(' ');
            formattedDate = `${day}/${month}/${year} ${time}`;

            return formattedDate;
        } else {
            const optionsWithoutTime: Intl.DateTimeFormatOptions = {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                timeZone: 'America/Lima'
            };

            const formatter = new Intl.DateTimeFormat('en-CA', optionsWithoutTime);
            let formattedDate = formatter.format(now);

            // Ajustar el formato para que coincida con "yyyyMMdd"
            const [year, month, day] = formattedDate.split('-');
            formattedDate = `${year}${month}${day}`;

            return formattedDate;
        }
    }
}

class Request {

    private JIRA_URL = "https://innovacionpacifico.atlassian.net";
    private QMETRY_URL = "https://qtmcloud.qmetry.com/rest/api";
    private user_email = "";
    private user_apikey = "";

    constructor(user_email: string, user_apikey: string) {
        this.user_email = user_email;
        this.user_apikey = user_apikey;
    }

    authenticateBasic = async () => {
        const userAuth = `${this.user_email}:${this.user_apikey}`;
        return `Basic ${btoa(userAuth)}`;
    };

    getProfile = async () => {
        try {
            const auth = await this.authenticateBasic();
            const host = `${this.JIRA_URL}/rest/api/3/myself`;
            const response = await fetch(host, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: auth,
                },
            });
            if (!response.ok) {
                return null;
            } else {
                return await response.json();
            }
        } catch (error) {
            console.log("Error al obtener el perfil del usuario", error);
            return null;
        }
    };
    
    validateCredential = async () => {
        try {
            const formBody = "classifier=json&key=qtm4j-test-management&width=100%&height=100%";
    
            const host = `${this.JIRA_URL}/plugins/servlet/ac/com.infostretch.QmetryTestManager/qtm4j-test-management`;
            const response = await fetch(host, {
                method: "POST",
                body: formBody,
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    Authorization: await this.authenticateBasic(),
                },
            });
            
            if (!response.ok) {
                return null;
            } else {
                const json = await response.json();
                return `jwt ${json.contextJwt}`;
            };
        } catch (error) {
            console.log("Error al validar las credenciales", error);
            return "";
        }
    };
    
    checkApiKey = async (jwt: string, projectId: string) => {
        try {
            const url = `${this.QMETRY_URL}/ui/apikey/AUTOMATION/${projectId}`;
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: jwt,
                },
            });
    
            const json = await response.json();
            return json.key;
        } catch (error) {
            console.log("Error al verificar la API Key de Automate", error);
            return null;
        }
    };

    generateApiKey = async (jwt: string, projectId: string) => {
        try {
            const url = `${this.QMETRY_URL}/ui/apikey/generate`;
            const body = {
                locale: "en_US",
                timezone: "America/Bogota",
                label: "Agent",
                apiKeyPurpose: "AUTOMATION",
                projectId,
            };
    
            const response = await fetch(url, {
                method: "POST",
                body: JSON.stringify(body),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: jwt,
                },
            });
    
            const json = await response.json();
            return json.key;
        } catch (error) {
            console.log("Error al generar la API Key de Automate", error);
            return null;
        }
    };

    searchFolderCycle = async (jwt: string, projectId: string) => {
        try {
            const url = `${this.QMETRY_URL}/ui/projects/${projectId}/testcycle-folders?withCount=true`;
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: jwt,
                },
            });
            return await response.json();
        } catch (error) {
            console.log("Error al buscar las carpetas de ciclo", error);
            return null;
        }
    };

    importResult = async (apikey: string, body: any) => {
        try {
            const url = `${this.QMETRY_URL}/automation/importresult`;
            const response = await fetch(url, {
                method: "POST",
                body: JSON.stringify(body),
                headers: {
                    "Content-Type": "application/json",
                    apiKey: apikey,
                },
            });
            return await response.json();
        } catch (error) {
            console.log("Error al importar los resultados", error);
            return null;
        }
    };

    uploadResult = async (apikey: string, url: string, cucumber: any) => {
        try {
            const response = await fetch(url, {
                method: "PUT",
                body: cucumber,
                headers: {
                    "Content-Type": "multipart/form-data",
                    apiKey: apikey,
                },
            });
            return response.ok;
        } catch (error) {
            console.log("Error al subir los resultados", error);
            return null;
        }
    };

    validateUpload = async (apikey: string, identificador: string) => {
        try {
            const url = `${this.QMETRY_URL}/automation/importresult/track?trackingId=${identificador}`;
            const response = await fetch(url, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    apiKey: apikey,
                },
            });
            return await response.json();
        } catch (error) {
            console.log("Error al validar el estado", error);
            return null;
        }
    };

    searchTask = async (taskKey: string) => {
        try {
            const url = `${this.JIRA_URL}/rest/api/3/search`;
            const body = { jql: `issuekey IN (${taskKey})` };
    
            const response = await fetch(url, {
                method: "POST",
                body: JSON.stringify(body),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: await this.authenticateBasic(),
                },
            });
            return await response.json();
        } catch (error) {
            console.log("Error al buscar la tarea", error);
            return null;
        }
    };

    linkStoryCycle = async (jwt: string, cycleId: string, taskId: string) => {
        try {
            const url = `${this.QMETRY_URL}/ui/testcycles/${cycleId}/requirements/link`;
            const body = { 
                filter: { 
                    jql: `id IN (${taskId})` 
                } 
            };
    
            const response = await fetch(url, {
                method: "POST",
                body: JSON.stringify(body),
                headers: {
                    "Content-Type": "application/json",
                    Authorization: jwt,
                },
            });
            return await response.ok;
        } catch (error) {
            console.log("Error al vincular historia a ciclo", error);
            return null;
        }
    };
}

class Data {
    
    static getDataImport = (props: { [key: string]: string }) => {
        let customFields = [
            { name: "Plataforma", value: props.PLATAFORMA },
            { name: "Quarter", value: props.QUARTER },
            { name: "Sprint (Personalizado)", value: props.SPRINT },
            { name: "Squad", value: props.SQUAD },
            { name: "Entorno", value: props.ENTORNO },
        ];
    
        let body = {
            format: "cucumber",
            attachFile: true,
            isZip: false,
            environment: props.AMBIENTE,
            matchTestSteps: true,
            fields: {
                testCycle: {
                    description: "Automatizado con Playwright",
                    components: [props.COMPONENT],
                    priority: props.PRIORITY,
                    status: "Done",
                    folderId: props.FOLDER_ID,
                    summary: `${props.TASK}_${props.COMPONENT}_${Tools.getDate(false)}`,
                    assignee: props.ACCOUNT_ID,
                    reporter: props.ACCOUNT_ID,
                    plannedStartDate: Tools.getDate(true),
                    plannedEndDate: Tools.getDate(true),
                    customFields: customFields
                },
                testCase: {
                    description: "Automatizado con Playwright",
                    components: [props.COMPONENT],
                    priority: props.PRIORITY,
                    status: "Done",
                    assignee: props.ACCOUNT_ID,
                    reporter: props.ACCOUNT_ID,
                    customFields: [
                        {
                            name: "Automatizable",
                            value: props.AUTOMATIZABLE,
                            cascadeValue: props.ESTADO
                        },
                        {
                            name: "Tipo de Prueba",
                            value: props.TIPO_PRUEBA,
                        }
                    ]
                },
                testCaseExecution: {
                    comment: "Automatizado con Playwright",
                    assignee: props.ACCOUNT_ID,
                    customFields: [
                        { name: "Plataforma", value: props.PLATAFORMA },
                    ]
                }
            }
        };
    
        return body;
    }
}

class Uploader {

    private request!: Request;
    private props: { [key: string]: string } = {};

    constructor() {
        const args = process.argv.slice(2);
        const taskArg = args.find(arg => arg.startsWith('--task='));

        const userEmail = process.env.EMAIL || "";
        const userToken = process.env.APIKEY || "";
        const project = process.env.PROJECT_ID || "";
        const component = process.env.COMPONENT || "";
        const quarter = process.env.QUARTER || "Q1";
        const sprint = process.env.SPRINT || "Sprint 1";
        const squad = process.env.SQUAD || "";
        const ambiente = process.env.AMBIENTE || "Integration";
        const priority = process.env.PRIORITY || "Medium";
        const entorno = process.env.ENTORNO || "Chrome";
        const task = taskArg ? taskArg.split('=')[1] : "";

        if (task !== "") {
            this.validateField("EMAIL", userEmail);
            this.validateField("APIKEY", userToken);
            this.validateField("PROJECT_ID", project);
            this.validateField("COMPONENT", component);
            this.validateField("SQUAD", squad);
            this.validateField("QUARTER", quarter);
            this.validateField("SPRINT", sprint);
            this.validateField("AMBIENTE", ambiente);
            this.validateField("PRIORITY", priority);

            const cucumber = new Cucumber();
            const cucumberJson = cucumber.output();

            this.props = {
                ACCOUNT_ID: process.env.ACCOUNT_ID || "",
                PROJECT_ID: project,
                // Test Case
                AUTOMATIZABLE: "Si",
                ESTADO: "Terminado",
                TIPO_PRUEBA: "Funcional",
                ENTORNO: entorno,
                // Test Cycle
                PLATAFORMA: "Front-End",
                COMPONENT: component,
                QUARTER: quarter,
                SPRINT: sprint,
                SQUAD: squad,
                AMBIENTE: ambiente,
                PRIORITY: priority,
                // Another
                CUCUMBER_JSON: cucumberJson || "",
                FOLDER_ID: "-1",
                TASK: task,
            }

            this.request = new Request(userEmail, userToken);
            this.operation();
        }
    }

    private validateField(fieldName: string, fieldValue: string) {
        if (!fieldValue) {
            console.error(`No se ha configurado el campo ${fieldName} en el archivo playwright.env.`);
            process.exit(1);
        }
    }

    private async operation() {
        // 0. Generar las credenciales
        const jwt = await this.request.validateCredential();
        if (!jwt) return console.error("[ERROR] No se pudo validar la credencial");

        // 1. Obtener el perfil del usuario
        const accountId = this.props.ACCOUNT_ID;
        if (accountId === "") {
            const profile = await this.request.getProfile();
            if (!profile) return console.error("[ERROR] No se pudo obtener el perfil del usuario");
            this.props.ACCOUNT_ID = profile.accountId;
        }

        // 2. Obtener o generar la API Key
        const projectId = this.props.PROJECT_ID;
        let apiKey = await this.request.checkApiKey(jwt, projectId);
        if (!apiKey) apiKey = await this.request.generateApiKey(jwt, projectId);
        if (!apiKey) return console.error("[ERROR] No se pudo generar la API Key");

        // 3. Obtener el Folder ID del ciclo de prueba según el squad
        const folderCycle = await this.request.searchFolderCycle(jwt, projectId);
        const listFolder = folderCycle.data;
        if (listFolder.length == 0) return console.error("[ERROR] No se pudo obtener la lista de carpetas");
        
        const folderId = listFolder.find((folder: any) => folder.name === this.props.SQUAD);
        if (!folderId) return console.error("[ERROR] No se encontró la carpeta del squad");
        this.props.FOLDER_ID = folderId.id;

        // 4. Generar la solicitud de importación
        const ticket = await this.request.importResult(apiKey, Data.getDataImport(this.props));
        if (!ticket?.url) {
            console.error("[ERROR]", ticket.errorMessage);
            return console.log("[ERROR]", JSON.stringify(ticket.errors, null, 2));
        }

        await this.request.uploadResult(apiKey, ticket?.url, this.props.CUCUMBER_JSON);

        // 5. Validar el estado de la importación
        let testCycleId = await this.validateImport(apiKey, ticket?.trackingId);
        if (testCycleId == "") {
            return console.error("[ERROR] No se pudo validar la importación");
        }

        // 6. Linkear la tarea con el ciclo de prueba
        const task = await this.request.searchTask(this.props.TASK);
        const issues = task.issues ? task.issues : [];
        if (issues.length > 0) {
            const issue = issues[0];
            const issueId = issue.id;
            await this.request.linkStoryCycle(jwt, testCycleId, issueId);
            console.log("[SUCCESS] Linking issue " + issue.key + " with test cycle " + testCycleId);
        } else {
            console.log("[WARNING] No se encontró la tarea " + this.props.TASK);
        }
        console.log("===================================================================");
    }

    validateImport = async (apiKey: string, trackingId: string) => {
        let response = "";
        let currentAttempts = 0;
        const maxAttempts = 5;

        while (currentAttempts < maxAttempts) {
            try {
                const validate = await this.request.validateUpload(apiKey, trackingId);
                if (validate.processStatus === "SUCCESS" || validate.importStatus === "SUCCESS") {
                    console.log("[SUCCESS] Importación a QMetry exitosa: " + trackingId);
                    const testCycle = validate.summary;
                    response = testCycle[0].testCycle;
                    break;
                } else if (validate.importStatus === "FAILED") {
                    console.log("[FAILED] Importación a QMetry fallida " + trackingId);
                    break;
                } else {
                    console.log("[PENDING] Importación a QMetry en proceso " + trackingId);
                    currentAttempts++;
                    await new Promise(resolve => setTimeout(resolve, 6000));
                }
            } catch (error) {
                console.log("[FAILED] Importación a QMetry fallida " + trackingId);
                break;
            }
        }
        return response;
    }
}
export default new Uploader;