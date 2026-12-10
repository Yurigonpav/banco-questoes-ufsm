"""
Gera a base histórica unificada de classificados do Vestibular UFSM (2023–2026)
em `dados/classificados.json` e `dados/classificados_data.js`.

Fontes oficiais utilizadas (sem invenção de dados):
  - 2023: Vestibular Extraordinário UFSM 2023 — Listagem dos classificados por cota e pontuação (40 págs., 482 classificados, escala 0–100)
  - 2024: Vestibular UFSM 2024 — Listagem Definitiva de Classificados (119 págs., escala 0–130)
  - 2025: Vestibular UFSM 2025 — Listagem Definitiva dos Classificados (108 págs., escala 0–130)
  - 2026: Vestibular UFSM 2026 — Lista Definitiva de Classificados (`vestibular_2026_definitiva_classificados.pdf` / `cursos_ufsm_2026.js`, escala 0–130)

Regras:
  - Nunca inventa notas ou vagas: combinações ano/curso/cota ausentes nos documentos
    oficiais são marcadas explicitamente como "indisponível".
  - 2023 utiliza cotas da Lei 12.711 anterior (L1->LB_EP, L2->LB_PPI, L5->LI_EP, L6->LI_PPI,
    L9->LB_PCD, L13->LI_PCD). As antigas cotas L10 e L14 (extintas em 2024) são preservadas
    como metadado informativo sem misturar com LB_PCD/LI_PCD.
"""

from __future__ import annotations
import json
from pathlib import Path

MODALIDADES_PADRAO = ["AC", "LI_EP", "LB_EP", "LI_PPI", "LB_PPI", "LI_PCD", "LB_PCD", "LI_Q", "LB_Q"]

ESCALAS_POR_ANO = {
    2023: {"escala_maxima": 100, "escala_diferente": True, "rotulo": "Vestibular Extraordinário 2023 (escala 0–100)"},
    2024: {"escala_maxima": 130, "escala_diferente": False, "rotulo": "Vestibular UFSM 2024 (escala 0–130)"},
    2025: {"escala_maxima": 130, "escala_diferente": False, "rotulo": "Vestibular UFSM 2025 (escala 0–130)"},
    2026: {"escala_maxima": 130, "escala_diferente": False, "rotulo": "Vestibular UFSM 2026 (escala 0–130)"},
}

# Formato das tuplas: (curso_canonico, curso_documento, vagas, nota_primeiro, nota_ultimo)
# Para 2023: dict por cota -> (vagas, primeiro, ultimo, cota_original)
RAW_2023 = [
    ("Administração - Noturno - Campus Santa Maria", "515 - Administração - Noturno", {
        "AC": (9, 69.0, 58.56, "AC"),
        "LB_EP": (2, 50.0, 46.3, "L1"),
        "LB_PPI": (3, 54.68, 51.28, "L2"),
        "LI_EP": (1, 57.0, 57.0, "L5"),
        "LI_PPI": (3, 45.84, 32.2, "L6"),
    }),
    ("Administração - Noturno - Campus Palmeira das Missões", "2005 - Administração (Noturno) - Campus Palmeira das Missões", {
        "AC": (10, 78.66, 33.32, "AC"),
        "LB_EP": (5, 43.04, 26.76, "L1"),
        "LI_EP": (2, 47.04, 32.88, "L5"),
    }),
    ("Agronomia - Campus Santa Maria", "401 - Agronomia", {
        "AC": (9, 75.8, 55.76, "AC"),
        "LB_EP": (2, 51.72, 42.68, "L1"),
        "LB_PPI": (2, 33.34, 28.2, "L2"),
        "LI_EP": (1, 62.72, 62.72, "L5"),
        "LI_PPI": (3, 39.76, 26.2, "L6"),
        # L10 (1 cand: 42.76) - cota legada PcD+PPI+BR
    }),
    ("Alimentos", "407 - Alimentos", {
        "AC": (11, 63.84, 33.48, "AC"),
        "LB_EP": (1, 43.98, 43.98, "L1"),
        "LI_EP": (1, 71.0, 71.0, "L5"),
        "LI_PPI": (2, 44.0, 41.76, "L6"),
    }),
    ("Arquitetura e Urbanismo - Campus Cachoeira do Sul", "4002 - Arquitetura e Urbanismo - Campus Cachoeira do Sul", {
        "AC": (4, 64.68, 62.56, "AC"),
        "LB_EP": (2, 48.26, 46.4, "L1"),
        "LB_PPI": (2, 45.12, 36.04, "L2"),
        "LI_EP": (2, 71.48, 63.72, "L5"),
        "LI_PPI": (2, 49.44, 36.76, "L6"),
    }),
    ("Ciências Contábeis - Diurno", "524 - Ciências Contábeis - Diurno", {
        "AC": (6, 58.12, 51.36, "AC"),
        "LB_EP": (3, 60.28, 51.0, "L1"),
        "LB_PPI": (1, 37.2, 37.2, "L2"),
        "LI_EP": (4, 54.56, 41.2, "L5"),
    }),
    ("Ciências Econômicas - Noturno - Campus Santa Maria", "504 - Ciências Econômicas (Noturno)", {
        "AC": (6, 67.96, 63.36, "AC"),
        "LB_EP": (1, 61.44, 61.44, "L1"),
        "LB_PPI": (1, 47.28, 47.28, "L2"),
        "LI_EP": (4, 68.38, 61.44, "L5"),
        "LI_PPI": (2, 70.16, 39.2, "L6"),
    }),
    ("Direito - Noturno - Campus Santa Maria", "519 - Direito - Noturno", {
        "AC": (6, 85.08, 71.06, "AC"),
        "LB_EP": (1, 68.56, 68.56, "L1"),
        "LB_PPI": (2, 42.38, 39.0, "L2"),
        "LI_EP": (1, 78.12, 78.12, "L5"),
        "LI_PPI": (2, 55.56, 55.44, "L6"),
        "LB_PCD": (1, 44.04, 44.04, "L9"),
        "LI_PCD": (1, 58.28, 58.28, "L13"),
    }),
    ("Educação Especial - Noturno", "637 - Educação Especial - Licenciatura Plena (noturno)", {
        "AC": (7, 60.78, 43.4, "AC"),
        "LB_EP": (1, 33.72, 33.72, "L1"),
        "LB_PPI": (3, 38.72, 24.44, "L2"),
        "LI_EP": (1, 52.52, 52.52, "L5"),
        "LI_PPI": (2, 58.56, 41.4, "L6"),
        "LI_PCD": (1, 44.12, 44.12, "L13"),
    }),
    ("Educação Física - Bacharelado", "809 - Educação Física - Bacharelado", {
        "AC": (5, 64.46, 58.78, "AC"),
        "LB_EP": (1, 58.36, 58.36, "L1"),
        "LB_PPI": (3, 57.48, 37.16, "L2"),
        "LI_EP": (1, 60.5, 60.5, "L5"),
        "LI_PPI": (3, 41.96, 32.44, "L6"),
    }),
    ("Educação Física - Licenciatura", "801 - Educação Física - Licenciatura Plena", {
        "AC": (5, 53.28, 45.68, "AC"),
        "LB_EP": (1, 47.68, 47.68, "L1"),
        "LB_PPI": (2, 40.4, 36.6, "L2"),
        "LI_EP": (2, 64.4, 49.52, "L5"),
        "LI_PPI": (2, 35.96, 28.88, "L6"),
        # L10 (1 cand: 39.96)
    }),
    ("Enfermagem - Campus Santa Maria", "209 - Enfermagem", {
        "AC": (4, 69.68, 61.9, "AC"),
        "LB_EP": (1, 52.06, 52.06, "L1"),
        "LB_PPI": (3, 45.24, 43.84, "L2"),
        "LI_EP": (1, 58.12, 58.12, "L5"),
        "LI_PPI": (3, 44.24, 39.28, "L6"),
    }),
    ("Engenharia Acústica", "311 - Engenharia Acústica", {
        "AC": (3, 60.22, 34.4, "AC"),
        "LB_EP": (1, 45.4, 45.4, "L1"),
    }),
    ("Engenharia Agrícola - Campus Cachoeira do Sul", "4005 - Engenharia Agrícola - Campus Cachoeira do Sul", {
        "AC": (5, 41.4, 27.84, "AC"),
        "LI_EP": (2, 38.28, 38.16, "L5"),
    }),
    ("Engenharia Civil", "302 - Engenharia Civil", {
        "AC": (5, 76.52, 65.12, "AC"),
        "LB_EP": (2, 75.38, 65.0, "L1"),
        "LB_PPI": (2, 40.76, 40.12, "L2"),
        "LI_EP": (4, 70.68, 57.4, "L5"),
    }),
    ("Engenharia de Computação", "312 - Engenharia de Computação", {
        "AC": (6, 78.24, 69.96, "AC"),
        "LB_EP": (2, 61.84, 54.62, "L1"),
        "LB_PPI": (1, 58.72, 58.72, "L2"),
        "LI_EP": (1, 86.8, 86.8, "L5"),
        "LI_PPI": (3, 61.44, 49.56, "L6"),
        # L10 (1 cand: 28.48)
    }),
    ("Engenharia de Controle e Automação", "310 - Engenharia de Controle e Automação", {
        "AC": (7, 68.4, 44.48, "AC"),
        "LB_EP": (2, 40.9, 33.72, "L1"),
        "LI_EP": (3, 56.34, 51.9, "L5"),
    }),
    ("Engenharia de Produção", "313 - Engenharia de Produção", {
        "AC": (11, 67.32, 33.6, "AC"),
        "LI_EP": (2, 63.9, 45.34, "L5"),
    }),
    ("Engenharia de Transportes e Logística", "4004 - Engenharia de Transportes e Logística - Campus Cachoeira do Sul", {
        "AC": (1, 65.82, 65.82, "AC"),
        "LB_PPI": (1, 52.28, 52.28, "L2"),
        "LI_EP": (1, 42.72, 42.72, "L5"),
    }),
    ("Engenharia Elétrica - Campus Santa Maria", "303 - Engenharia Elétrica", {
        "AC": (4, 75.94, 65.82, "AC"),
        "LB_EP": (3, 49.32, 31.34, "L1"),
        "LI_EP": (4, 63.82, 48.56, "L5"),
        "LI_PPI": (1, 49.72, 49.72, "L6"),
    }),
    ("Engenharia Elétrica - Campus Cachoeira do Sul", "4001 - Engenharia Elétrica - Campus Cachoeira do Sul", {
        "AC": (4, 63.92, 38.27, "AC"),
        "LI_EP": (1, 42.68, 42.68, "L5"),
    }),
    ("Engenharia Florestal - Campus Santa Maria", "402 - Engenharia Florestal", {
        "AC": (5, 66.28, 47.56, "AC"),
        "LB_EP": (3, 48.32, 37.12, "L1"),
        "LB_PPI": (1, 32.2, 32.2, "L2"),
        "LI_EP": (3, 54.04, 41.72, "L5"),
        "LI_PPI": (1, 41.4, 41.4, "L6"),
    }),
    ("Engenharia Mecânica - Campus Santa Maria", "304 - Engenharia Mecânica", {
        "AC": (4, 78.58, 76.24, "AC"),
        "LB_EP": (4, 51.96, 45.1, "L1"),
        "LI_EP": (4, 76.28, 65.22, "L5"),
    }),
    ("Engenharia Mecânica - Campus Cachoeira do Sul", "4003 - Engenharia Mecânica - Campus Cachoeira do Sul", {
        "AC": (5, 54.4, 39.44, "AC"),
        "LB_EP": (2, 47.6, 23.2, "L1"),
        "LI_EP": (1, 42.88, 42.88, "L5"),
    }),
    ("Engenharia Química - Campus Santa Maria", "305 - Engenharia Química", {
        "AC": (5, 78.48, 64.06, "AC"),
        "LB_EP": (4, 48.86, 45.72, "L1"),
        "LI_EP": (3, 65.08, 59.82, "L5"),
        "LI_PPI": (1, 41.12, 41.12, "L6"),
    }),
    ("Engenharia Ambiental e Sanitária - Campus Santa Maria", "309 - Engenharia Sanitária e Ambiental", {
        "AC": (4, 56.27, 26.9, "AC"),
        "LB_EP": (2, 40.32, 35.12, "L1"),
        "LI_EP": (2, 53.4, 30.32, "L5"),
    }),
    ("Farmácia", "211 - Farmácia", {
        "AC": (7, 75.48, 62.2, "AC"),
        "LB_EP": (1, 47.36, 47.36, "L1"),
        "LB_PPI": (3, 48.4, 35.0, "L2"),
        "LI_EP": (1, 67.64, 67.64, "L5"),
        "LI_PPI": (3, 46.68, 37.84, "L6"),
    }),
    ("Fisioterapia", "210 - Fisioterapia", {
        "AC": (3, 68.48, 63.68, "AC"),
        "LB_EP": (1, 58.82, 58.82, "L1"),
        "LB_PPI": (2, 58.38, 40.04, "L2"),
        "LI_EP": (1, 61.94, 61.94, "L5"),
        "LI_PPI": (3, 50.27, 45.0, "L6"),
        # L10 (1 cand: 25.76)
    }),
    ("Física - Licenciatura - Noturno", "126 - Física - Licenciatura Plena (Noturno)", {
        "AC": (2, 60.88, 39.16, "AC"),
        "LB_PPI": (1, 40.62, 40.62, "L2"),
        "LI_EP": (1, 58.44, 58.44, "L5"),
    }),
    ("Letras - Espanhol", "737 - Letras - Espanhol e Literaturas da Língua Espanhola (noturno)", {
        "AC": (9, 66.48, 54.54, "AC"),
        "LB_EP": (1, 38.38, 38.38, "L1"),
        "LI_EP": (1, 47.56, 47.56, "L5"),
        "LI_PCD": (1, 54.4, 54.4, "L13"),
    }),
    ("Matemática - Licenciatura - Noturno", "125 - Matemática - Licenciatura Plena (Noturno)", {
        "AC": (9, 73.2, 56.8, "AC"),
        "LB_EP": (1, 28.2, 28.2, "L1"),
        "LI_EP": (2, 64.08, 47.62, "L5"),
        "LI_PPI": (1, 33.88, 33.88, "L6"),
    }),
    ("Medicina", "202 - Medicina", {
        "AC": (9, 90.8, 87.32, "AC"),
        "LB_EP": (2, 85.16, 76.66, "L1"),
        "LB_PPI": (1, 68.78, 68.78, "L2"),
        "LI_EP": (1, 87.58, 87.58, "L5"),
        "LI_PPI": (1, 73.58, 73.58, "L6"),
        "LB_PCD": (1, 64.8, 64.8, "L9"),
        "LI_PCD": (1, 71.78, 71.78, "L13"),
        # L10 (1 cand: 46.16), L14 (1 cand: 54.0)
    }),
    ("Medicina Veterinária", "403 - Medicina Veterinária", {
        "AC": (7, 71.18, 65.96, "AC"),
        "LB_EP": (1, 50.7, 50.7, "L1"),
        "LB_PPI": (2, 46.0, 45.16, "L2"),
        "LI_EP": (1, 58.28, 58.28, "L5"),
        "LI_PPI": (3, 61.8, 41.44, "L6"),
        "LB_PCD": (1, 46.3, 46.3, "L9"),
    }),
    ("Odontologia", "203 - Odontologia", {
        "AC": (5, 64.18, 63.24, "AC"),
        "LB_EP": (1, 53.56, 53.56, "L1"),
        "LB_PPI": (3, 44.68, 37.32, "L2"),
        "LI_EP": (1, 76.52, 76.52, "L5"),
        "LI_PPI": (2, 54.24, 51.72, "L6"),
        "LI_PCD": (1, 34.88, 34.88, "L13"),
    }),
    ("Pedagogia - Noturno", "627 - Pedagogia - Licenciatura Plena (noturno)", {
        "AC": (6, 63.18, 58.16, "AC"),
        "LB_EP": (2, 36.04, 32.32, "L1"),
        "LB_PPI": (2, 59.6, 37.88, "L2"),
        "LI_EP": (4, 64.56, 40.72, "L5"),
    }),
    ("Redes de Computadores", "078.CTISM - Redes de Computadores", {
        "AC": (8, 76.32, 32.16, "AC"),
        "LB_EP": (1, 54.84, 54.84, "L1"),
        "LI_EP": (3, 56.12, 39.44, "L5"),
        "LI_PPI": (1, 19.04, 19.04, "L6"),
    }),
    ("Serviço Social", "528 - Serviço Social - Bacharelado (noturno)", {
        "AC": (7, 70.52, 49.28, "AC"),
        "LB_EP": (4, 46.2, 33.2, "L1"),
        "LI_EP": (4, 60.12, 54.84, "L5"),
    }),
    ("Sistemas de Informação - Campus Santa Maria", "314 - Sistemas de Informação", {
        "AC": (6, 79.34, 69.32, "AC"),
        "LB_EP": (2, 53.0, 51.6, "L1"),
        "LB_PPI": (2, 44.76, 43.18, "L2"),
        "LI_EP": (3, 71.82, 64.44, "L5"),
        "LI_PPI": (1, 47.32, 47.32, "L6"),
    }),
    ("Zootecnia - Campus Santa Maria", "404 - Zootecnia", {
        "AC": (5, 55.28, 41.44, "AC"),
        "LB_EP": (3, 52.68, 30.2, "L1"),
        "LB_PPI": (1, 40.84, 40.84, "L2"),
        "LI_EP": (3, 46.9, 31.6, "L5"),
        "LI_PPI": (1, 46.96, 46.96, "L6"),
    }),
]

RAW_2024 = [
    ("Artes Cênicas - Área Básica de Ingresso", "ABI - Artes Cênicas", {
        "AC": (10, 69.2, 51.4), "LI_PPI": (1, 52.05, 52.05),
    }),
    ("Ciências Biológicas - Área Básica de Ingresso - Campus Santa Maria", "ABI - Ciências Biológicas", {
        "AC": (6, 96.7, 87.8), "LI_EP": (3, 80.9, 72.0), "LI_PPI": (2, 66.9, 45.5), "LB_EP": (3, 77.9, 42.6),
    }),
    ("Administração - Diurno - Campus Santa Maria", "Administração - Diurno", {
        "AC": (11, 90.3, 69.0), "LI_EP": (5, 59.8, 49.0), "LB_EP": (2, 46.7, 46.6),
    }),
    ("Administração - Diurno - Campus Palmeira das Missões", "Administração - Diurno - Campus Palmeira das Missões", {
        "AC": (3, 71.6, 49.8),
    }),
    ("Administração - Noturno - Campus Santa Maria", "Administração - Noturno", {
        "AC": (9, 86.5, 69.5), "LI_EP": (6, 68.8, 49.7), "LI_PPI": (1, 40.3, 40.3), "LB_EP": (2, 54.5, 44.1),
    }),
    ("Administração - Noturno - Campus Palmeira das Missões", "Administração - Noturno - Campus Palmeira das Missões", {
        "AC": (5, 64.8, 55.0),
    }),
    ("Agronegócio", "Agronegócio", {
        "AC": (3, 70.7, 54.3),
    }),
    ("Agronomia - Campus Santa Maria", "Agronomia", {
        "AC": (18, 89.9, 70.9), "LI_EP": (3, 70.4, 66.5), "LI_PPI": (7, 59.8, 36.0), "LB_EP": (8, 67.1, 49.5),
    }),
    ("Agronomia - Campus Frederico Westphalen", "Agronomia - Campus Frederico Westphalen", {
        "AC": (11, 71.0, 44.1),
    }),
    ("Alimentos", "Alimentos", {
        "AC": (5, 68.5, 52.0),
    }),
    ("Arquitetura e Urbanismo - Campus Santa Maria", "Arquitetura e Urbanismo", {
        "AC": (4, 94.7, 92.1), "LI_EP": (1, 83.6, 83.6), "LI_PCD": (1, 60.3, 60.3),
        "LI_Q": (1, 53.4, 53.4), "LI_PPI": (1, 78.3, 78.3), "LB_EP": (3, 80.8, 68.8), "LB_PPI": (1, 61.6, 61.6),
    }),
    ("Arquitetura e Urbanismo - Campus Cachoeira do Sul", "Arquitetura e Urbanismo - Campus Cachoeira do Sul", {
        "AC": (16, 101.3, 66.0), "LI_EP": (2, 49.2, 43.7),
    }),
    ("Arquivologia", "Arquivologia", {
        "AC": (3, 98.4, 36.9),
    }),
    ("Artes Visuais - Bacharelado", "Artes Visuais - Bacharelado", {
        "AC": (8, 86.9, 62.9), "LI_EP": (3, 61.5, 35.6), "LI_PPI": (2, 57.3, 44.9),
    }),
    ("Artes Visuais - Licenciatura", "Artes Visuais - Licenciatura", {
        "AC": (5, 74.6, 41.8),
    }),
    ("Ciência da Computação", "Ciência da Computação - Bacharelado", {
        "AC": (6, 107.3, 97.2), "LI_EP": (1, 96.8, 96.8), "LI_PPI": (3, 63.4, 49.4), "LB_EP": (4, 80.9, 68.2),
    }),
    ("Ciências Biológicas - Campus Palmeira das Missões", "Ciências Biológicas - Campus Palmeira das Missões", {
        "AC": (4, 73.7, 46.9),
    }),
    ("Ciências Contábeis - Diurno", "Ciências Contábeis - Diurno", {
        "AC": (8, 88.6, 64.3), "LI_EP": (6, 67.9, 49.8),
    }),
    ("Ciências Contábeis - Noturno", "Ciências Contábeis (Noturno)", {
        "AC": (6, 73.6, 65.8), "LI_EP": (3, 63.4, 44.5), "LI_PPI": (4, 53.4, 44.5), "LB_EP": (1, 49.2, 49.2),
    }),
    ("Ciências Econômicas - Campus Palmeira das Missões", "Ciências Econômicas - Noturno - Campus Palmeira das Missões", {
        "AC": (2, 73.5, 61.5),
    }),
    ("Ciências Econômicas - Diurno - Campus Santa Maria", "Ciências Econômicas (Diurno)", {
        "AC": (12, 106.9, 51.5), "LI_EP": (2, 76.5, 71.5),
    }),
    ("Ciências Econômicas - Noturno - Campus Santa Maria", "Ciências Econômicas (Noturno)", {
        "AC": (7, 109.7, 52.9),
    }),
    ("Ciências Sociais - Bacharelado", "Ciências Sociais - Bacharelado - Noturno", {
        "AC": (8, 84.9, 67.2), "LI_EP": (2, 60.7, 49.7),
    }),
    ("Ciências Sociais - Licenciatura", "Ciências Sociais - Licenciatura - Noturno", {
        "AC": (1, 70.3, 70.3),
    }),
    ("Comunicação Social - Produção Editorial", "Comunicação Social - Produção Editorial", {
        "AC": (10, 91.6, 52.6), "LI_EP": (3, 54.7, 48.4),
    }),
    ("Comunicação Social - Publicidade e Propaganda - Campus Santa Maria", "Comunicação Social - Publicidade e Propaganda - Campus Santa Maria", {
        "AC": (5, 83.0, 79.8), "LI_EP": (1, 78.2, 78.2), "LI_PPI": (2, 59.3, 58.6), "LB_EP": (4, 71.0, 63.9), "LB_PPI": (1, 38.0, 38.0),
    }),
    ("Comunicação Social - Relações Públicas", "Comunicação Social - Relações Públicas", {
        "AC": (11, 76.9, 50.5),
    }),
    ("Dança - Bacharelado", "Dança - Bacharelado", {
        "AC": (5, 65.5, 50.7), "LI_EP": (1, 45.5, 45.5),
    }),
    ("Dança - Licenciatura", "Dança - Licenciatura", {
        "AC": (1, 66.1, 66.1),
    }),
    ("Desenho Industrial", "Desenho Industrial", {
        "AC": (6, 89.0, 83.4), "LI_EP": (3, 77.7, 73.5), "LI_PCD": (3, 62.0, 49.0), "LB_EP": (2, 68.8, 38.0),
    }),
    ("Direito - Diurno", "Direito - Diurno", {
        "AC": (6, 106.1, 93.7), "LI_EP": (1, 91.2, 91.2), "LI_PCD": (1, 53.0, 53.0), "LI_PPI": (2, 70.4, 56.1), "LB_EP": (4, 90.2, 71.8),
    }),
    ("Direito - Noturno - Campus Santa Maria", "Direito - Noturno", {
        "AC": (6, 93.8, 85.8), "LI_EP": (1, 84.0, 84.0), "LI_PPI": (3, 62.6, 53.2), "LB_EP": (1, 76.8, 76.8), "LB_PPI": (3, 68.6, 55.2),
    }),
    ("Educação Especial - Diurno", "Educação Especial - Licenciatura Plena - Diurno", {
        "AC": (4, 70.4, 45.8),
    }),
    ("Educação Especial - Noturno", "Educação Especial - Licenciatura Plena - Noturno", {
        "AC": (1, 43.4, 43.4),
    }),
    ("Educação Física - Bacharelado", "Educação Física - Bacharelado", {
        "AC": (10, 84.4, 70.5), "LI_EP": (2, 68.8, 68.7), "LI_PPI": (2, 62.3, 60.9), "LB_EP": (5, 66.2, 52.0), "LB_PPI": (1, 58.4, 58.4),
    }),
    ("Educação Física - Licenciatura", "Educação Física - Licenciatura Plena", {
        "AC": (15, 79.4, 39.4), "LI_EP": (3, 61.2, 36.6), "LI_PPI": (1, 33.0, 33.0),
    }),
    ("Eletrônica Industrial", "Eletrônica Industrial", {
        "AC": (3, 69.2, 54.7),
    }),
    ("Enfermagem - Campus Santa Maria", "Enfermagem", {
        "AC": (7, 79.0, 73.4), "LI_EP": (1, 72.8, 72.8), "LI_Q": (1, 68.6, 68.6), "LI_PPI": (2, 65.2, 63.0), "LB_EP": (1, 71.4, 71.4), "LB_PPI": (3, 57.1, 42.6),
    }),
    ("Enfermagem - Campus Palmeira das Missões", "Enfermagem - Campus Palmeira das Missões", {
        "AC": (9, 82.05, 44.2),
    }),
    ("Engenharia Acústica", "Engenharia Acústica", {
        "AC": (7, 89.45, 59.3),
    }),
    ("Engenharia Aeroespacial", "Engenharia Aeroespacial", {
        "AC": (6, 110.7, 99.6), "LI_EP": (3, 98.8, 95.7), "LI_Q": (1, 48.2, 48.2), "LI_PPI": (1, 71.1, 71.1), "LB_EP": (1, 76.4, 76.4), "LB_PPI": (2, 69.6, 53.2),
    }),
    ("Engenharia Agrícola - Campus Cachoeira do Sul", "Engenharia Agrícola - Campus Cachoeira do Sul", {
        "AC": (5, 66.2, 48.0),
    }),
    ("Engenharia Ambiental e Sanitária - Campus Santa Maria", "Engenharia Ambiental e Sanitária", {
        "AC": (3, 66.15, 44.2),
    }),
    ("Engenharia Civil", "Engenharia Civil", {
        "AC": (11, 101.0, 80.6), "LI_EP": (2, 77.6, 75.8), "LI_PPI": (3, 70.0, 51.1), "LB_EP": (4, 65.4, 56.6), "LB_PPI": (3, 47.0, 40.2),
    }),
    ("Engenharia de Computação", "Engenharia da Computação", {
        "AC": (6, 96.5, 75.6), "LI_EP": (6, 75.2, 63.6), "LI_PPI": (1, 51.0, 51.0), "LB_EP": (1, 61.2, 61.2),
    }),
    ("Engenharia de Controle e Automação", "Engenharia de Controle e Automação", {
        "AC": (4, 80.3, 62.6),
    }),
    ("Engenharia de Produção", "Engenharia de Produção", {
        "AC": (13, 84.3, 45.2), "LI_EP": (1, 71.9, 71.9),
    }),
    ("Engenharia de Telecomunicações", "Engenharia de Telecomunicações", {
        "AC": (2, 79.8, 70.4),
    }),
    ("Engenharia de Transportes e Logística", "Engenharia de Transportes e Logística - Campus Cachoeira do Sul", {
        "AC": (1, 52.2, 52.2),
    }),
    ("Engenharia Elétrica - Campus Santa Maria", "Engenharia Elétrica", {
        "AC": (14, 100.7, 69.2), "LI_EP": (4, 74.9, 65.3),
    }),
    ("Engenharia Elétrica - Campus Cachoeira do Sul", "Engenharia Elétrica - Campus Cachoeira do Sul", {
        "AC": (4, 94.1, 69.0),
    }),
    ("Engenharia Florestal - Campus Santa Maria", "Engenharia Florestal", {
        "AC": (7, 87.0, 47.4),
    }),
    ("Engenharia Mecânica - Campus Santa Maria", "Engenharia Mecânica", {
        "AC": (7, 90.7, 78.8), "LI_EP": (4, 76.5, 60.8), "LI_PCD": (1, 57.3, 57.3), "LI_PPI": (1, 62.3, 62.3), "LB_EP": (2, 71.5, 43.3),
    }),
    ("Engenharia Mecânica - Campus Cachoeira do Sul", "Engenharia Mecânica - Campus Cachoeira do Sul", {
        "AC": (7, 73.8, 40.4),
    }),
    ("Engenharia Química - Campus Santa Maria", "Engenharia Química", {
        "AC": (11, 95.6, 78.0), "LI_EP": (7, 77.8, 60.5), "LI_PPI": (2, 62.9, 58.4), "LB_EP": (2, 68.2, 66.1),
    }),
    ("Estatística", "Estatística - Bacharelado", {
        "AC": (2, 85.3, 55.5),
    }),
    ("Fabricação Mecânica", "Fabricação Mecânica", {
        "AC": (2, 76.7, 66.3),
    }),
    ("Farmácia", "Farmácia", {
        "AC": (15, 101.6, 77.3), "LI_EP": (3, 75.8, 73.8), "LI_PCD": (1, 50.0, 50.0), "LI_PPI": (3, 59.9, 46.6), "LB_EP": (7, 64.8, 58.4), "LB_PPI": (1, 46.8, 46.8),
    }),
    ("Filosofia - Bacharelado", "Filosofia - Bacharelado - Noturno", {
        "AC": (2, 76.7, 43.4),
    }),
    ("Filosofia - Licenciatura", "Filosofia - Licenciatura Plena", {
        "AC": (4, 71.0, 54.1),
    }),
    ("Fisioterapia", "Fisioterapia", {
        "AC": (7, 94.1, 85.7), "LI_EP": (1, 83.0, 83.0), "LI_Q": (1, 52.5, 52.5), "LI_PPI": (1, 75.9, 75.9), "LB_EP": (1, 77.8, 77.8), "LB_PCD": (1, 50.0, 50.0), "LB_PPI": (3, 59.4, 56.0),
    }),
    ("Física - Bacharelado", "Física - Bacharelado", {
        "AC": (6, 91.6, 57.4),
    }),
    ("Física - Licenciatura - Noturno", "FÍSICA - Licenciatura - Noturno", {
        "AC": (4, 92.4, 58.0),
    }),
    ("Fonoaudiologia", "Fonoaudiologia", {
        "AC": (4, 85.5, 79.5), "LI_EP": (3, 76.2, 71.4), "LI_PCD": (1, 61.3, 61.3), "LB_EP": (3, 67.8, 55.9), "LB_PPI": (1, 49.2, 49.2),
    }),
    ("Geografia - Bacharelado", "Geografia - Bacharelado", {
        "AC": (1, 59.5, 59.5),
    }),
    ("Geografia - Licenciatura", "Geografia - Licenciatura", {
        "AC": (5, 73.0, 61.4),
    }),
    ("Geoprocessamento", "Geoprocessamento", {
        "AC": (3, 80.8, 62.4),
    }),
    ("Gestão Ambiental", "Gestão Ambiental", {
        "AC": (1, 64.0, 64.0),
    }),
    ("Gestão de Cooperativas", "Gestão de Cooperativas", {
        "AC": (3, 59.1, 49.5),
    }),
    ("Gestão de Turismo", "Gestão de Turismo", {
        "AC": (3, 77.6, 49.0),
    }),
    ("História - Bacharelado", "História - Bacharelado", {
        "AC": (7, 84.7, 44.6),
    }),
    ("História - Licenciatura", "História - Licenciatura", {
        "AC": (7, 91.7, 68.4), "LI_EP": (4, 69.0, 58.2), "LI_PPI": (1, 58.4, 58.4), "LB_EP": (1, 56.0, 56.0),
    }),
    ("Comunicação Social - Jornalismo - Campus Santa Maria", "Jornalismo", {
        "AC": (5, 93.8, 77.7), "LI_EP": (1, 69.5, 69.5), "LI_PPI": (2, 67.2, 43.1), "LB_EP": (5, 67.3, 49.2),
    }),
    ("Jornalismo - Campus Frederico Westphalen", "Jornalismo - Campus Frederico Westphalen", {
        "AC": (4, 75.6, 46.9),
    }),
    ("Letras - Espanhol", "Letras - Espanhol e Literaturas - Licenciatura - Noturno", {
        "AC": (3, 69.6, 46.8),
    }),
    ("Letras - Inglês", "Letras - Inglês e Literaturas - Licenciatura", {
        "AC": (10, 95.2, 44.4),
    }),
    ("Letras - Língua Portuguesa - Bacharelado", "Letras - Língua Portuguesa - Bacharelado", {
        "AC": (6, 76.9, 46.2),
    }),
    ("Letras - Português - Licenciatura", "Letras - Português e Literaturas - Licenciatura", {
        "AC": (11, 96.5, 69.1), "LI_EP": (2, 55.5, 54.7),
    }),
    ("Matemática - Bacharelado", "Matemática - Bacharelado", {
        "AC": (3, 95.7, 65.7),
    }),
    ("Matemática - Licenciatura - Diurno", "Matemática - Licenciatura", {
        "AC": (2, 87.2, 63.0),
    }),
    ("Matemática - Licenciatura - Noturno", "Matemática - Licenciatura - Noturno", {
        "AC": (2, 80.6, 77.8),
    }),
    ("Medicina", "Medicina", {
        "AC": (18, 115.5, 110.2), "LI_EP": (3, 109.8, 109.0), "LI_PCD": (2, 103.6, 93.9),
        "LI_Q": (1, 62.2, 62.2), "LI_PPI": (3, 101.8, 100.4), "LB_EP": (3, 103.4, 101.7),
        "LB_PCD": (2, 83.6, 80.0), "LB_PPI": (4, 98.8, 83.7),
    }),
    ("Medicina Veterinária", "Medicina Veterinária", {
        "AC": (14, 111.5, 82.8), "LI_EP": (3, 81.4, 79.8), "LI_PPI": (2, 67.8, 64.0),
        "LB_EP": (3, 71.6, 67.2), "LB_PPI": (6, 62.8, 57.2),
    }),
    ("Meteorologia", "Meteorologia", {
        "AC": (2, 60.2, 45.6),
    }),
    ("Nutrição - Campus Santa Maria", "Nutrição", {
        "AC": (3, 97.1, 90.1), "LI_EP": (1, 79.0, 79.0), "LI_PCD": (1, 62.9, 62.9),
        "LI_PPI": (4, 72.1, 43.4), "LB_EP": (1, 74.0, 74.0), "LB_PPI": (1, 39.8, 39.8),
    }),
    ("Nutrição - Campus Palmeira das Missões", "Nutrição - Campus Palmeira das Missões", {
        "AC": (9, 83.3, 45.5),
    }),
    ("Odontologia", "Odontologia", {
        "AC": (10, 103.9, 89.1), "LI_EP": (2, 84.9, 84.0), "LI_PPI": (2, 72.6, 56.6),
        "LB_EP": (2, 76.7, 66.8), "LB_PPI": (5, 62.8, 40.1),
    }),
    ("Pedagogia - Diurno", "Pedagogia - Licenciatura - Diurno", {
        "AC": (13, 82.6, 31.0),
    }),
    ("Pedagogia - Noturno", "Pedagogia - Licenciatura - Noturno", {
        "AC": (7, 69.1, 42.2), "LI_EP": (1, 42.1, 42.1),
    }),
    ("Psicologia", "Psicologia", {
        "AC": (5, 96.4, 93.0), "LI_EP": (1, 90.2, 90.2), "LI_PCD": (1, 46.4, 46.4),
        "LI_Q": (1, 40.8, 40.8), "LI_PPI": (1, 73.6, 73.6), "LB_EP": (1, 72.4, 72.4), "LB_PPI": (3, 60.0, 50.8),
    }),
    ("Química - Bacharelado", "Química - Bacharelado", {
        "AC": (4, 81.3, 67.2),
    }),
    ("Química - Licenciatura", "Química - Licenciatura", {
        "AC": (1, 65.6, 65.6),
    }),
    ("Química Industrial - Campus Santa Maria", "Química Industrial", {
        "AC": (2, 72.2, 70.9),
    }),
    ("Redes de Computadores", "Redes de Computadores", {
        "AC": (9, 74.8, 47.0),
    }),
    ("Relações Internacionais", "Relações Internacionais", {
        "AC": (7, 93.9, 81.9), "LI_EP": (5, 81.7, 74.9), "LI_PPI": (2, 72.0, 64.3), "LB_EP": (1, 70.1, 70.1),
    }),
    ("Relações Públicas - Campus Frederico Westphalen", "Relações Públicas - Campus Frederico Westphalen", {
        "AC": (4, 63.3, 54.9),
    }),
    ("Serviço Social", "Serviço Social - Bacharelado - Noturno", {
        "AC": (4, 67.0, 57.4),
        # Medalhista: 1 (39.2)
    }),
    ("Sistemas de Informação - Campus Santa Maria", "Sistemas de Informação", {
        "AC": (6, 91.1, 83.5), "LI_EP": (2, 80.6, 76.6), "LI_PCD": (2, 70.5, 69.1),
        "LI_PPI": (1, 70.7, 70.7), "LB_EP": (2, 56.2, 43.8), "LB_PPI": (1, 55.7, 55.7),
    }),
    ("Sistemas de Informação - Campus Frederico Westphalen", "Sistemas de Informação - Campus Frederico Westphalen", {
        "AC": (9, 77.6, 53.4), "LI_EP": (4, 66.8, 48.8), "LB_EP": (1, 45.4, 45.4),
    }),
    ("Sistemas para Internet", "Sistemas para Internet", {
        "AC": (9, 73.2, 52.1), "LI_EP": (3, 54.5, 48.3), "LB_EP": (2, 57.25, 47.8),
    }),
    ("Teatro - Licenciatura - Campus Santa Maria", "Teatro", {
        "AC": (3, 78.0, 66.1),
    }),
    ("Terapia Ocupacional", "Terapia Ocupacional", {
        "AC": (11, 81.6, 60.2), "LI_EP": (2, 55.8, 55.6), "LB_EP": (1, 47.05, 47.05),
    }),
    ("Zootecnia - Campus Santa Maria", "Zootecnia", {
        "AC": (17, 67.4, 49.3), "LI_EP": (4, 55.6, 48.1), "LB_Q": (1, 48.6, 48.6),
    }),
    ("Zootecnia - Campus Palmeira das Missões", "Zootecnia - Campus Palmeira das Missões", {
        "AC": (3, 60.9, 51.4),
    }),
]

RAW_2025 = [
    ("Administração - Diurno - Campus Santa Maria", "Administração - Diurno - Campus Santa Maria", {
        "AC": (9, 81.9, 64.2), "LI_EP": (3, 59.5, 50.2), "LI_PPI": (2, 34.9, 33.2), "LB_EP": (4, 54.4, 35.5),
    }),
    ("Administração - Diurno - Campus Palmeira das Missões", "Administração - Diurno - Campus Palmeira das Missões", {
        "AC": (1, 33.9, 33.9),
    }),
    ("Administração - Noturno - Campus Palmeira das Missões", "Administração - Noturno - Campus Palmeira das Missões", {
        "AC": (8, 54.9, 29.4),
    }),
    ("Administração - Noturno - Campus Santa Maria", "Administração - Noturno - Campus Santa Maria", {
        "AC": (9, 75.7, 60.0), "LI_EP": (1, 58.2, 58.2), "LI_PPI": (3, 52.0, 27.0), "LB_EP": (5, 47.2, 26.9),
    }),
    ("Agronegócio", "Agronegócio", {
        "AC": (4, 50.7, 30.5),
    }),
    ("Agronomia - Campus Frederico Westphalen", "Agronomia - Campus Frederico Westphalen", {
        "AC": (11, 78.5, 50.6), "LI_EP": (6, 51.6, 37.8), "LB_EP": (1, 36.3, 36.3),
    }),
    ("Agronomia - Campus Santa Maria", "Agronomia - Campus Santa Maria", {
        "AC": (18, 83.2, 61.6), "LI_EP": (3, 59.0, 57.6), "LI_Q": (1, 40.8, 40.8), "LI_PPI": (5, 55.8, 48.2), "LB_EP": (3, 57.5, 48.0), "LB_PPI": (6, 44.3, 26.5),
    }),
    ("Alimentos", "Alimentos", {
        "AC": (7, 78.4, 32.6),
    }),
    ("Arquitetura e Urbanismo - Campus Cachoeira do Sul", "Arquitetura e Urbanismo - Campus Cachoeira do Sul", {
        "AC": (15, 94.3, 47.0), "LI_EP": (3, 47.6, 29.6),
    }),
    ("Arquitetura e Urbanismo - Campus Santa Maria", "Arquitetura e Urbanismo - Campus Santa Maria", {
        "AC": (4, 100.6, 84.9), "LI_EP": (1, 79.6, 79.6), "LI_PPI": (4, 61.2, 51.6), "LB_EP": (1, 76.9, 76.9), "LB_PPI": (2, 46.1, 45.1),
    }),
    ("Arquivologia", "Arquivologia", {
        "AC": (4, 52.2, 48.4),
    }),
    ("Artes Cênicas - Área Básica de Ingresso", "Artes Cênicas - Área Básica de Ingresso", {
        "AC": (4, 79.1, 62.5), "LI_EP": (3, 59.5, 50.2), "LI_PPI": (2, 51.5, 41.4), "LB_EP": (2, 46.7, 37.1),
    }),
    ("Artes Visuais - Bacharelado", "Artes Visuais - Bacharelado", {
        "AC": (5, 72.7, 60.4), "LI_EP": (4, 56.5, 49.3), "LI_PPI": (2, 48.3, 41.1), "LB_EP": (2, 52.9, 52.4),
    }),
    ("Artes Visuais - Licenciatura", "Artes Visuais - Licenciatura", {
        "AC": (6, 86.1, 36.2), "LI_EP": (4, 61.9, 35.9),
    }),
    ("Ciência da Computação", "Ciência da Computação", {
        "AC": (6, 95.8, 89.6), "LI_EP": (1, 85.6, 85.6), "LI_PCD": (1, 47.4, 47.4), "LI_PPI": (1, 62.3, 62.3), "LB_EP": (1, 65.9, 65.9), "LB_PPI": (4, 56.2, 40.1),
    }),
    ("Ciências Biológicas - Área Básica de Ingresso - Campus Santa Maria", "Ciências Biológicas - Área Básica de Ingresso - Campus Santa Maria", {
        "AC": (6, 84.5, 75.8), "LI_EP": (1, 75.1, 75.1), "LI_PCD": (1, 60.4, 60.4), "LI_PPI": (3, 60.5, 43.2), "LB_EP": (1, 72.1, 72.1), "LB_PPI": (2, 42.2, 33.8),
    }),
    ("Ciências Biológicas - Campus Palmeira das Missões", "Ciências Biológicas - Campus Palmeira das Missões", {
        "AC": (4, 73.8, 31.4),
    }),
    ("Ciências Contábeis - Diurno", "Ciências Contábeis - Diurno", {
        "AC": (6, 75.5, 57.4), "LI_EP": (6, 57.3, 35.7), "LB_EP": (2, 50.5, 40.3),
    }),
    ("Ciências Contábeis - Noturno", "Ciências Contábeis - Noturno", {
        "AC": (6, 71.05, 58.6), "LI_EP": (1, 57.0, 57.0), "LI_PPI": (5, 47.0, 36.0), "LB_EP": (2, 48.4, 44.3),
    }),
    ("Ciências Econômicas - Campus Palmeira das Missões", "Ciências Econômicas - Campus Palmeira das Missões", {
        "AC": (8, 79.3, 39.1), "LI_EP": (1, 38.6, 38.6),
    }),
    ("Ciências Econômicas - Diurno - Campus Santa Maria", "Ciências Econômicas - Diurno - Campus Santa Maria", {
        "AC": (6, 95.9, 73.5), "LI_EP": (3, 73.1, 65.4), "LI_PPI": (3, 64.8, 43.6), "LB_EP": (2, 55.4, 54.2),
    }),
    ("Ciências Econômicas - Noturno - Campus Santa Maria", "Ciências Econômicas - Noturno - Campus Santa Maria", {
        "AC": (9, 85.2, 61.9), "LI_EP": (4, 63.8, 40.7), "LB_EP": (1, 37.5, 37.5),
    }),
    ("Ciências Sociais - Bacharelado", "Ciências Sociais - Bacharelado", {
        "AC": (5, 67.8, 43.0),
    }),
    ("Ciências Sociais - Licenciatura", "Ciências Sociais - Licenciatura", {
        "AC": (4, 55.1, 35.6),
    }),
    ("Comunicação Social - Jornalismo - Campus Santa Maria", "Comunicação Social - Jornalismo - Campus Santa Maria", {
        "AC": (5, 91.4, 73.1), "LI_EP": (2, 67.9, 66.6), "LI_PPI": (3, 43.9, 34.7), "LB_EP": (3, 49.9, 45.3),
    }),
    ("Comunicação Social - Produção Editorial", "Comunicação Social - Produção Editorial", {
        "AC": (6, 73.2, 47.2),
    }),
    ("Comunicação Social - Publicidade e Propaganda - Campus Santa Maria", "Comunicação Social - Publicidade e Propaganda - Campus Santa Maria", {
        "AC": (5, 75.9, 69.9), "LI_EP": (1, 59.1, 59.1), "LI_PPI": (3, 55.9, 46.7), "LB_EP": (1, 48.9, 48.9), "LB_PPI": (3, 44.3, 41.1),
    }),
    ("Comunicação Social - Relações Públicas", "Comunicação Social - Relações Públicas", {
        "AC": (11, 72.9, 48.9), "LI_EP": (2, 49.7, 47.5),
    }),
    ("Dança - Bacharelado", "Dança - Bacharelado", {
        "AC": (3, 67.7, 46.0),
    }),
    ("Dança - Licenciatura", "Dança - Licenciatura", {
        "AC": (4, 63.7, 42.2), "LI_EP": (1, 39.7, 39.7), "LI_PPI": (1, 38.3, 38.3),
    }),
    ("Desenho Industrial", "Desenho Industrial", {
        "AC": (6, 76.1, 69.2), "LI_EP": (5, 67.25, 63.3), "LI_PPI": (1, 45.4, 45.4), "LB_EP": (2, 61.9, 42.3),
    }),
    ("Direito - Diurno", "Direito - Diurno", {
        "AC": (6, 106.6, 90.4), "LI_EP": (1, 89.5, 89.5), "LI_Q": (1, 52.6, 52.6), "LI_PPI": (1, 74.2, 74.2), "LB_EP": (1, 73.6, 73.6), "LB_PPI": (4, 53.0, 48.5),
    }),
    ("Direito - Noturno - Campus Santa Maria", "Direito - Noturno - Campus Santa Maria", {
        "AC": (6, 94.4, 82.5), "LI_EP": (1, 80.6, 80.6), "LI_PCD": (1, 51.7, 51.7), "LI_Q": (1, 40.3, 40.3), "LI_PPI": (1, 66.1, 66.1), "LB_EP": (1, 58.7, 58.7), "LB_PPI": (3, 50.9, 35.1),
    }),
    ("Educação Especial - Diurno", "Educação Especial - Diurno", {
        "AC": (7, 74.6, 36.0),
    }),
    ("Educação Especial - Noturno", "Educação Especial - Noturno", {
        "AC": (6, 80.9, 34.5),
    }),
    ("Educação Física - Bacharelado", "Educação Física - Bacharelado", {
        "AC": (10, 77.2, 62.6), "LI_EP": (2, 56.8, 56.5), "LI_PCD": (1, 36.5, 36.5), "LI_PPI": (2, 46.6, 38.8), "LB_EP": (2, 54.3, 53.2), "LB_PPI": (3, 39.4, 32.3),
    }),
    ("Educação Física - Licenciatura", "Educação Física - Licenciatura", {
        "AC": (11, 79.5, 49.9), "LI_EP": (5, 51.3, 34.5), "LI_PPI": (1, 44.2, 44.2), "LB_EP": (2, 43.9, 41.0), "LB_PPI": (1, 36.1, 36.1),
    }),
    ("Enfermagem - Campus Palmeira das Missões", "Enfermagem - Campus Palmeira das Missões", {
        "AC": (9, 63.8, 47.3), "LI_EP": (3, 46.0, 43.9), "LI_PPI": (1, 31.2, 31.2), "LB_EP": (1, 36.3, 36.3),
    }),
    ("Enfermagem - Campus Santa Maria", "Enfermagem - Campus Santa Maria", {
        "AC": (7, 76.6, 66.9), "LI_EP": (1, 63.4, 63.4), "LI_Q": (1, 43.8, 43.8), "LI_PPI": (1, 52.4, 52.4), "LB_EP": (1, 60.4, 60.4), "LB_Q": (1, 43.5, 43.5), "LB_PPI": (3, 46.6, 38.6),
    }),
    ("Engenharia Acústica", "Engenharia Acústica", {
        "AC": (7, 69.5, 39.6),
    }),
    ("Engenharia Aeroespacial", "Engenharia Aeroespacial", {
        "AC": (6, 116.4, 97.4), "LI_EP": (2, 84.1, 75.9), "LI_PCD": (1, 74.0, 74.0), "LI_PPI": (1, 73.2, 73.2), "LB_EP": (4, 70.0, 59.3),
    }),
    ("Engenharia Agrícola - Campus Cachoeira do Sul", "Engenharia Agrícola - Campus Cachoeira do Sul", {
        "AC": (3, 65.1, 41.9),
    }),
    ("Engenharia Ambiental e Sanitária - Campus Frederico Westphalen", "Engenharia Ambiental e Sanitária - Campus Frederico Westphalen", {
        "AC": (1, 47.6, 47.6),
    }),
    ("Engenharia Ambiental e Sanitária - Campus Santa Maria", "Engenharia Ambiental e Sanitária - Campus Santa Maria", {
        "AC": (7, 77.2, 43.0),
    }),
    ("Engenharia Civil", "Engenharia Civil", {
        "AC": (11, 96.7, 74.2), "LI_EP": (8, 73.3, 48.6), "LI_PPI": (1, 47.8, 47.8), "LB_EP": (3, 54.7, 40.9),
    }),
    ("Engenharia de Computação", "Engenharia de Computação", {
        "AC": (6, 93.3, 81.0), "LI_EP": (1, 81.0, 81.0), "LI_PPI": (2, 45.9, 34.8), "LB_EP": (5, 60.8, 42.4),
    }),
    ("Engenharia de Controle e Automação", "Engenharia de Controle e Automação", {
        "AC": (7, 88.6, 58.0), "LI_EP": (4, 57.9, 46.1), "LI_PPI": (1, 46.1, 46.1), "LB_EP": (2, 52.7, 45.2),
    }),
    ("Engenharia de Produção", "Engenharia de Produção", {
        "AC": (7, 67.3, 62.8), "LI_EP": (6, 60.1, 43.4), "LB_EP": (1, 50.2, 50.2),
    }),
    ("Engenharia de Telecomunicações", "Engenharia de Telecomunicações", {
        "AC": (4, 57.6, 50.0),
    }),
    ("Engenharia de Transportes e Logística", "Engenharia de Transportes e Logística", {
        "AC": (4, 68.0, 39.6),
    }),
    ("Engenharia Elétrica - Campus Cachoeira do Sul", "Engenharia Elétrica - Campus Cachoeira do Sul", {
        "AC": (9, 70.2, 40.6),
    }),
    ("Engenharia Elétrica - Campus Santa Maria", "Engenharia Elétrica - Campus Santa Maria", {
        "AC": (9, 79.0, 66.0), "LI_EP": (7, 63.8, 52.4), "LI_PPI": (1, 38.6, 38.6), "LB_EP": (1, 35.6, 35.6),
    }),
    ("Engenharia Florestal - Campus Frederico Westphalen", "Engenharia Florestal - Campus Frederico Westphalen", {
        "AC": (3, 70.4, 40.7),
    }),
    ("Engenharia Florestal - Campus Santa Maria", "Engenharia Florestal - Campus Santa Maria", {
        "AC": (5, 86.4, 42.6),
    }),
    ("Engenharia Mecânica - Campus Cachoeira do Sul", "Engenharia Mecânica - Campus Cachoeira do Sul", {
        "AC": (6, 64.5, 45.8),
    }),
    ("Engenharia Mecânica - Campus Santa Maria", "Engenharia Mecânica - Campus Santa Maria", {
        "AC": (7, 101.4, 83.7), "LI_EP": (2, 72.3, 70.6), "LI_PPI": (4, 63.2, 47.9), "LB_EP": (2, 49.8, 33.4),
    }),
    ("Engenharia Química - Campus Santa Maria", "Engenharia Química - Campus Santa Maria", {
        "AC": (15, 96.4, 61.9), "LI_EP": (7, 68.8, 46.3),
    }),
    ("Estatística", "Estatística", {
        "AC": (6, 61.5, 50.9),
    }),
    ("Fabricação Mecânica", "Fabricação Mecânica", {
        "AC": (6, 70.0, 27.3),
    }),
    ("Farmácia", "Farmácia", {
        "AC": (15, 102.4, 73.7), "LI_EP": (3, 69.9, 68.5), "LI_PCD": (1, 39.3, 39.3), "LI_PPI": (2, 65.8, 64.0), "LB_EP": (3, 56.7, 51.5), "LB_PPI": (6, 50.8, 39.6),
    }),
    ("Filosofia - Bacharelado", "Filosofia - Bacharelado", {
        "AC": (4, 65.7, 40.1),
    }),
    ("Filosofia - Licenciatura", "Filosofia - Licenciatura", {
        "AC": (6, 67.0, 41.4),
    }),
    ("Fisioterapia", "Fisioterapia", {
        "AC": (7, 89.3, 76.9), "LI_EP": (1, 76.0, 76.0), "LI_PCD": (1, 44.0, 44.0), "LI_PPI": (5, 60.8, 41.2), "LB_EP": (1, 58.7, 58.7),
    }),
    ("Física - Bacharelado", "Física - Bacharelado", {
        "AC": (3, 67.6, 60.8), "LI_EP": (2, 46.4, 40.1),
    }),
    ("Física - Licenciatura - Diurno", "Física - Licenciatura - Diurno", {
        "AC": (2, 76.8, 49.0),
    }),
    ("Fonoaudiologia", "Fonoaudiologia", {
        "AC": (4, 87.4, 71.9), "LI_EP": (1, 68.9, 68.9), "LI_PPI": (3, 57.5, 47.6), "LB_EP": (1, 64.4, 64.4), "LB_PPI": (3, 46.0, 38.0),
    }),
    ("Geografia - Bacharelado", "Geografia - Bacharelado", {
        "AC": (3, 67.0, 45.5),
    }),
    ("Geografia - Licenciatura", "Geografia - Licenciatura", {
        "AC": (3, 66.3, 38.4),
    }),
    ("Geoprocessamento", "Geoprocessamento", {
        "AC": (5, 62.6, 31.8),
    }),
    ("Gestão Ambiental", "Gestão Ambiental", {
        "AC": (1, 41.7, 41.7),
    }),
    ("Gestão de Cooperativas", "Gestão de Cooperativas", {
        "AC": (4, 61.8, 32.6),
    }),
    ("Gestão de Turismo", "Gestão de Turismo", {
        "AC": (5, 59.1, 35.7),
    }),
    ("História - Bacharelado", "História - Bacharelado", {
        "AC": (8, 85.7, 56.2), "LI_EP": (2, 59.8, 48.7),
    }),
    ("História - Licenciatura", "História - Licenciatura", {
        "AC": (9, 83.9, 59.0), "LI_EP": (4, 53.9, 43.4),
    }),
    ("Jornalismo - Campus Frederico Westphalen", "Jornalismo - Campus Frederico Westphalen", {
        "AC": (4, 64.9, 44.3),
    }),
    ("Letras - Espanhol", "Letras - Espanhol", {
        "AC": (2, 50.6, 47.3),
    }),
    ("Letras - Inglês", "Letras - Inglês", {
        "AC": (5, 80.2, 60.3), "LI_EP": (5, 58.2, 48.4), "LI_PPI": (1, 39.3, 39.3), "LB_EP": (2, 50.9, 45.1),
    }),
    ("Letras - Língua Portuguesa - Bacharelado", "Letras - Língua Portuguesa - Bacharelado", {
        "AC": (2, 82.1, 65.05),
    }),
    ("Letras - Português - Licenciatura", "Letras - Português - Licenciatura", {
        "AC": (9, 77.8, 48.9), "LI_EP": (1, 43.4, 43.4),
    }),
    ("Matemática - Bacharelado", "Matemática - Bacharelado", {
        "AC": (3, 75.0, 55.7),
    }),
    ("Matemática - Licenciatura - Diurno", "Matemática - Licenciatura - Diurno", {
        "AC": (9, 87.4, 43.0), "LI_EP": (2, 66.6, 59.2),
    }),
    ("Matemática - Licenciatura - Noturno", "Matemática - Licenciatura - Noturno", {
        "AC": (5, 63.7, 46.9),
    }),
    ("Medicina", "Medicina", {
        "AC": (18, 118.7, 110.1), "LI_EP": (3, 108.5, 107.8), "LI_PCD": (2, 100.8, 90.6),
        "LI_Q": (1, 62.9, 62.9), "LI_PPI": (3, 98.7, 94.6), "LB_EP": (3, 97.3, 95.1),
        "LB_PCD": (2, 72.2, 70.6), "LB_Q": (1, 61.8, 61.8), "LB_PPI": (3, 82.8, 77.4),
    }),
    ("Medicina Veterinária", "Medicina Veterinária", {
        "AC": (14, 87.5, 76.7), "LI_EP": (3, 74.4, 71.8), "LI_PCD": (1, 46.3, 46.3),
        "LI_PPI": (2, 71.5, 67.0), "LB_EP": (3, 66.7, 64.6), "LB_PPI": (5, 61.4, 51.3),
    }),
    ("Meteorologia", "Meteorologia", {
        "AC": (1, 40.2, 40.2),
    }),
    ("Nutrição - Campus Palmeira das Missões", "Nutrição - Campus Palmeira das Missões", {
        "AC": (11, 64.9, 44.5), "LI_EP": (4, 53.0, 38.0),
    }),
    ("Nutrição - Campus Santa Maria", "Nutrição - Campus Santa Maria", {
        "AC": (3, 99.5, 80.1), "LI_EP": (1, 77.4, 77.4), "LI_PCD": (1, 75.9, 75.9),
        "LI_PPI": (1, 71.7, 71.7), "LB_EP": (1, 67.5, 67.5), "LB_PPI": (4, 43.2, 40.0),
    }),
    ("Odontologia", "Odontologia", {
        "AC": (10, 83.8, 74.0), "LI_EP": (2, 72.1, 71.3), "LI_PCD": (1, 42.0, 42.0),
        "LI_Q": (1, 41.4, 41.4), "LI_PPI": (4, 53.5, 40.5), "LB_EP": (2, 64.8, 58.6), "LB_PPI": (1, 50.7, 50.7),
    }),
    ("Pedagogia - Diurno", "Pedagogia - Diurno", {
        "AC": (13, 72.2, 38.5),
    }),
    ("Pedagogia - Noturno", "Pedagogia - Noturno", {
        "AC": (7, 77.4, 43.2), "LI_EP": (3, 46.0, 36.2), "LI_PPI": (3, 38.5, 27.0), "LB_EP": (1, 33.3, 33.3),
    }),
    ("Processos Químicos", "Processos Químicos", {
        "AC": (1, 70.4, 70.4),
    }),
    ("Psicologia", "Psicologia", {
        "AC": (5, 93.7, 87.0), "LI_EP": (1, 85.6, 85.6), "LI_PCD": (1, 73.1, 73.1),
        "LI_PPI": (1, 73.7, 73.7), "LB_EP": (1, 80.3, 80.3), "LB_PCD": (1, 61.8, 61.8), "LB_PPI": (3, 61.8, 60.1),
    }),
    ("Química - Bacharelado", "Química - Bacharelado", {
        "AC": (7, 69.0, 37.9), "LI_EP": (2, 58.4, 56.1),
    }),
    ("Química - Licenciatura", "Química - Licenciatura", {
        "AC": (4, 52.5, 35.5),
    }),
    ("Química Industrial - Campus Santa Maria", "Química Industrial - Campus Santa Maria", {
        "AC": (3, 52.3, 50.5),
    }),
    ("Redes de Computadores", "Redes de Computadores", {
        "AC": (10, 62.3, 41.4),
    }),
    ("Relações Internacionais", "Relações Internacionais", {
        "AC": (7, 85.5, 73.4), "LI_EP": (1, 73.3, 73.3), "LI_PPI": (2, 62.6, 60.6), "LB_EP": (1, 71.3, 71.3), "LB_PPI": (4, 57.5, 37.4),
    }),
    ("Relações Públicas - Campus Frederico Westphalen", "Relações Públicas - Campus Frederico Westphalen", {
        "AC": (3, 66.7, 42.8),
    }),
    ("Serviço Social", "Serviço Social", {
        "AC": (11, 58.0, 32.3), "LI_EP": (2, 45.25, 44.6), "LB_EP": (1, 42.9, 42.9),
    }),
    ("Sistemas de Informação - Campus Frederico Westphalen", "Sistemas de Informação - Campus Frederico Westphalen", {
        "AC": (6, 68.6, 64.3), "LI_EP": (5, 60.1, 51.6), "LI_PPI": (3, 48.2, 40.5),
    }),
    ("Sistemas de Informação - Campus Santa Maria", "Sistemas de Informação - Campus Santa Maria", {
        "AC": (6, 92.6, 77.4), "LI_EP": (1, 76.6, 76.6), "LI_PPI": (1, 56.2, 56.2), "LB_EP": (1, 64.9, 64.9), "LB_PPI": (5, 51.6, 38.8),
    }),
    ("Sistemas para Internet", "Sistemas para Internet", {
        "AC": (9, 79.8, 51.6), "LI_EP": (5, 55.0, 44.1),
    }),
    ("Teatro - Licenciatura - Campus Santa Maria", "Teatro - Licenciatura - Campus Santa Maria", {
        "AC": (3, 48.9, 38.1),
    }),
    ("Terapia Ocupacional", "Terapia Ocupacional", {
        "AC": (6, 80.4, 69.0), "LI_EP": (4, 63.5, 56.8), "LI_PPI": (1, 46.5, 46.5), "LB_EP": (3, 53.4, 45.7),
    }),
    ("Zootecnia - Campus Palmeira das Missões", "Zootecnia - Campus Palmeira das Missões", {
        "AC": (5, 58.1, 39.9),
    }),
    ("Zootecnia - Campus Santa Maria", "Zootecnia - Campus Santa Maria", {
        "AC": (11, 69.2, 52.4), "LI_EP": (6, 50.4, 45.0), "LI_PPI": (4, 43.7, 34.6), "LB_EP": (1, 28.2, 28.2),
    }),
]


def carregar_2026():
    with open("cursos_ufsm_2026.js", encoding="utf-8") as f:
        txt = f.read()
    cursos_2026 = json.loads(txt.split("window.UFSM_CURSOS_2026 = ")[1].rstrip(";\n "))

    with open("convocacoes_ufsm_2026.js", encoding="utf-8") as f:
        txt_c = f.read()
    conv_2026 = json.loads(txt_c.split("window.UFSM_CONVOCACOES_2026 = ")[1].rstrip(";\n "))

    return cursos_2026, conv_2026


def main():
    cursos_2026, conv_2026 = carregar_2026()

    # Mapear dados por (ano, curso) -> dict de modalidades disponíveis
    por_ano_curso = {}
    todos_cursos = set(cursos_2026.keys())

    for curso, doc_nome, mods in RAW_2023:
        todos_cursos.add(curso)
        por_ano_curso[(2023, curso)] = (doc_nome, mods)

    for curso, doc_nome, mods in RAW_2024:
        todos_cursos.add(curso)
        por_ano_curso[(2024, curso)] = (doc_nome, mods)

    for curso, doc_nome, mods in RAW_2025:
        todos_cursos.add(curso)
        por_ano_curso[(2025, curso)] = (doc_nome, mods)

    for curso, mods in cursos_2026.items():
        todos_cursos.add(curso)
        por_ano_curso[(2026, curso)] = (curso, mods)

    cursos_ordenados = sorted(todos_cursos)
    anos = [2023, 2024, 2025, 2026]

    registros = []
    por_curso_index = {}
    indisponiveis_resumo = []

    for curso in cursos_ordenados:
        por_curso_index[curso] = {}
        for ano in anos:
            esc = ESCAPOS = ESCALAS_POR_ANO[ano]
            esc_max = esc["escala_maxima"]
            info_ac = por_ano_curso.get((ano, curso))
            doc_nome = info_ac[0] if info_ac else None
            mods_map = info_ac[1] if info_ac else {}
            por_curso_index[curso][str(ano)] = {}

            for mod in MODALIDADES_PADRAO:
                if ano == 2026:
                    d26 = mods_map.get(mod)
                    c26_mod = conv_2026.get(curso, {}).get("modalidades", {}).get(mod, {})
                    vagas_edital = c26_mod.get("vagasEdital")
                    if d26:
                        reg = {
                            "ano": 2026,
                            "curso": curso,
                            "curso_documento": doc_nome,
                            "modalidade": mod,
                            "cota_original": mod,
                            "escala_maxima": esc_max,
                            "vagas": d26["vagas"],
                            "vagas_edital": vagas_edital,
                            "nota_ultimo_classificado": round(float(d26["rawMin"]), 2),
                            "nota_primeiro_classificado": round(float(d26["rawMax"]), 2),
                            "media_classificados": round(float(d26["rawMedia"]), 2),
                            "disponivel": True,
                        }
                    else:
                        reg = {
                            "ano": 2026,
                            "curso": curso,
                            "curso_documento": doc_nome or "indisponível",
                            "modalidade": mod,
                            "cota_original": mod,
                            "escala_maxima": esc_max,
                            "vagas": "indisponível",
                            "vagas_edital": vagas_edital if vagas_edital is not None else "indisponível",
                            "nota_ultimo_classificado": "indisponível",
                            "nota_primeiro_classificado": "indisponível",
                            "disponivel": False,
                            "motivo": "Sem classificados na 1ª chamada oficial de 2026",
                        }
                else:
                    tup = mods_map.get(mod)
                    if tup:
                        if ano == 2023:
                            vagas, prim, ult, cota_orig = tup
                        else:
                            vagas, prim, ult = tup
                            cota_orig = mod
                        reg = {
                            "ano": ano,
                            "curso": curso,
                            "curso_documento": doc_nome,
                            "modalidade": mod,
                            "cota_original": cota_orig,
                            "escala_maxima": esc_max,
                            "vagas": int(vagas),
                            "nota_ultimo_classificado": round(float(ult), 2),
                            "nota_primeiro_classificado": round(float(prim), 2),
                            "disponivel": True,
                        }
                    else:
                        motivo = (
                            f"Curso sem classificados no documento oficial de {ano}"
                            if not info_ac
                            else f"Sem classificados na cota {mod} no documento oficial de {ano}"
                        )
                        reg = {
                            "ano": ano,
                            "curso": curso,
                            "curso_documento": doc_nome or "indisponível",
                            "modalidade": mod,
                            "cota_original": "indisponível",
                            "escala_maxima": esc_max,
                            "vagas": "indisponível",
                            "nota_ultimo_classificado": "indisponível",
                            "nota_primeiro_classificado": "indisponível",
                            "disponivel": False,
                            "motivo": motivo,
                        }

                registros.append(reg)
                por_curso_index[curso][str(ano)][mod] = {
                    "disponivel": reg["disponivel"],
                    "vagas": reg["vagas"],
                    "nota_ultimo_classificado": reg["nota_ultimo_classificado"],
                    "nota_primeiro_classificado": reg["nota_primeiro_classificado"],
                    "escala_maxima": esc_max,
                    "cota_original": reg["cota_original"],
                }
                if not reg["disponivel"]:
                    indisponiveis_resumo.append((ano, curso, mod))

    payload = {
        "metadata": {
            "versao": 1,
            "anos": anos,
            "escalas": {str(k): v for k, v in ESCALAS_POR_ANO.items()},
            "modalidades": MODALIDADES_PADRAO,
            "total_cursos": len(cursos_ordenados),
            "total_registros": len(registros),
            "total_disponiveis": sum(1 for r in registros if r["disponivel"]),
            "total_indisponiveis": len(indisponiveis_resumo),
            "observacoes": [
                "2023 corresponde ao Vestibular Extraordinário UFSM 2023 (escala máxima 100 pontos; cotas L1->LB_EP, L2->LB_PPI, L5->LI_EP, L6->LI_PPI, L9->LB_PCD, L13->LI_PCD; cotas legadas L10 e L14 não possuem equivalente direto após a Lei 14.723/2023).",
                "2024, 2025 e 2026 seguem o formato atual (escala máxima 130 pontos: 120 questões objetivas + até 10 pontos na Redação).",
                "Para cursos com 2 turmas no mesmo vestibular (ex.: 2024 Turma 1 e Turma 2), os classificados foram consolidados para obter o 1º classificado, o último classificado e o total de vagas preenchidas no ano.",
                "Combinações sem candidatos classificados nos documentos oficiais estão marcadas como 'indisponível'.",
            ],
        },
        "cursos": cursos_ordenados,
        "registros": registros,
    }

    out_dir = Path("dados")
    out_dir.mkdir(exist_ok=True)
    json_path = out_dir / "classificados.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    # Versão JS indexada por curso -> ano -> modalidade para acesso O(1) e compatibilidade com file://
    js_payload = {
        "metadata": payload["metadata"],
        "porCurso": por_curso_index,
    }
    js_path = out_dir / "classificados_data.js"
    with open(js_path, "w", encoding="utf-8") as f:
        f.write("/* Base Histórica Unificada UFSM 2023–2026 (gerada a partir de dados/classificados.json) */\n")
        f.write("window.UFSM_CLASSIFICADOS_HISTORICO = ")
        json.dump(js_payload, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")

    print(f"Cursos: {len(cursos_ordenados)}")
    print(f"Registros totais: {len(registros)} | Disponiveis: {payload['metadata']['total_disponiveis']} | Indisponiveis: {len(indisponiveis_resumo)}")
    for a in anos:
        d_a = [r for r in registros if r["ano"] == a and r["disponivel"]]
        c_a = len({r["curso"] for r in d_a})
        v_a = sum(r["vagas"] for r in d_a)
        print(f"  {a}: {c_a} cursos com dados, {len(d_a)} combinacoes curso/cota disponiveis, {v_a} classificados somados")


if __name__ == "__main__":
    main()
