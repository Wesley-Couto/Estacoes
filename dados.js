// ==========================================
// CONFIGURAÇÃO CENTRAL DE FORMULÁRIOS E TAREFAS
// ==========================================
const FORMULARIOS_EXTERNOS = [
    {
        id: "form_1",
        titulo: "1. CHECK-LIST DIÁRIO",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSc4v6_KL56tjJqakxfiiy4c0zPyR8ElrLbuv0aFtrZYO-GXLA/viewform",
        contabilizar: true
    },
    {
        id: "form_2",
        titulo: "2. CHECK-LIST DEA",
        url: "https://docs.google.com/forms/d/1Uiq2Z85dtfQXVUfXPlFWl8kIqPLkMXTXzFLw_-5H6fU/viewform?edit_requested=true",
        contabilizar: true
    },
    {
        id: "form_4",
        titulo: "3. CHECK LIST ATM",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSdYCd0Q0nhNq9eIgOBBBllZMWqLrbCgojTKJsIIeiToH_mxVQ/viewform",
        contabilizar: true
    },
    {
        id: "form_5",
        titulo: "4. CHECK LIST BILHETERIA",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSczaFm92wFpjvR05Mt1rx2WoZFav8NR_H0EaTQT44QrOhqIxg/viewform",
        contabilizar: true
    },
    {
        id: "form_copasa",
        titulo: "5. LEITURA DE ARQUIVOS COPASA",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSfKsgOPBiNZwsiREOLCmVUlEI5LEH1idKyxVlxCDD83rC9aNw/viewform",
        contabilizar: false
    }
];

const TAREFAS_INTERNAS = [
    {
        id: "check_1",
        titulo: "Preencher formulário de Entrega/Recebimento Estação"
    },
    {
        id: "check_2",
        titulo: "Conferir e preencher formulário de conferência claviculário"
    },
    {
        id: "check_3",
        titulo: "Conferir e preencher o formulário de entrega e recebimento dos escaninhos"
    },
    {
        id: "check_4",
        titulo: "Realizar DDS"
    },
    {
        id: "check_5",
        titulo: "(Líderes) Realizar checklist da bilheteria"
    },
    {
        id: "check_6",
        titulo: "(Líderes) Realizar lançamento de RAB’s e RVB"
    }
];

const IDS_EXTERNOS = FORMULARIOS_EXTERNOS.filter(item => item.contabilizar).map(item => item.id);
const IDS_INTERNOS = TAREFAS_INTERNAS.map(item => item.id);
const IDS_DIARIOS = [...IDS_EXTERNOS, ...IDS_INTERNOS];

// Mantido por compatibilidade com referências legadas
const formularios = [
    ...FORMULARIOS_EXTERNOS,
    ...TAREFAS_INTERNAS
];
