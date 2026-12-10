/* ==========================================================================
   ALVORADA MOTOS · HONDA PÓS-VENDA — ARQUIVO DE CONFIGURAÇÃO & REGRAS RÁPIDAS
   Edite aqui: mapeamento de empresas do Microwork, siglas de PAVs, metas de
   presença, parâmetros de sincronização (Supabase / Google Sheets) e tema.
   ========================================================================== */
window.ALVORADA_CONFIG = {
    // Tema inicial ao abrir o sistema ('honda-light' | 'honda-dark' | 'warm')
    defaultTheme: 'honda-light',

    // Mapeamento de códigos de empresa do Microwork para o nome oficial do PAV
    microworkCompanyMap: {
        AFR: 'AFRICANOS',
        AME: 'JARDIM AMÉRICA',
        ANJ: 'ANJO DA GUARDA',
        ARA: 'ARAÇAGY',
        BOA: 'BOA SORTE',
        BSO: 'BOA SORTE',
        COH: 'COHAB',
        COP: 'CIDADE OPERARIA',
        'PAÇ': 'MAIOBÃO',
        PAC: 'MAIOBÃO',
        MAI: 'MAIOBÃO',
        SAO: 'MATRIZ',
        MAT: 'MATRIZ',
        HOL: 'MATRIZ'
    },

    // Siglas curtas exibidas nos gráficos e cards
    pavShortLabels: {
        'MATRIZ': 'MATRIZ',
        'MAIOBÃO': 'MAIOBÃO',
        'CIDADE OPERARIA': 'C. OPERÁRIA',
        'COHAB': 'COHAB',
        'JARDIM AMÉRICA': 'J. AMÉRICA',
        'BOA SORTE': 'BOA SORTE',
        'AFRICANOS': 'AFRICANOS',
        'ARAÇAGY': 'ARAÇAGY',
        'ANJO DA GUARDA': 'A. GUARDA'
    },

    // Ordem oficial das unidades no Organograma Visual
    organogramaPavOrder: [
        'MAIOBÃO',
        'CIDADE OPERARIA',
        'COHAB',
        'JARDIM AMÉRICA',
        'BOA SORTE',
        'AFRICANOS',
        'ARAÇAGY',
        'ANJO DA GUARDA'
    ],

    // Conexão Supabase (Autenticação + Banco + Auditoria)
    supabase: {
        url: 'https://cvzyfpntygfnweaisyha.supabase.co',
        anonKey: 'sb_publishable_632Z9-GJ-TT-UVVCFOM3Eg_Jopp-1gH',
        autoSync: true
    },

    // URL padrão opcional do Google Apps Script (Nuvem Google Sheets)
    googleSheetsUrl: ''
};
