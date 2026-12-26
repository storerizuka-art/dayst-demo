// EDITE AQUI ou exporte pelo painel #admin. Preço: mude "price_brl". Visibilidade: "active": true/false.
// Status: atualizado | atualizando | risco | manutencao
const DISCORD = "https://discord.gg/h6DkaZM7zd";
const FEEDBACKS = "https://discord.com/channels/1533057339941326858/1533057341656662134";
const TIKTOK = "https://www.tiktok.com/@dayst.community";
const YOUTUBE = "https://www.youtube.com/@daystclips";
const DADOS = {
  "meta": {
    "store_name": "Dayst Community",
    "currency": "BRL",
    "updated_at": "2026-12-24",
    "source": "tabela da loja",
    "branding": {
      "primary_purple": "#482D6A",
      "accent_cyan": "#86F8FC",
      "dark_bg": "#1E1E1E",
      "light_text": "#FFFFFF",
      "heading_font": "Hey Comic",
      "body_font": "Inter"
    },
    "total_games": 8,
    "total_products": 31,
    "total_variants": 175,
    "total_catalog_products": 54
  },
  "games": [
    {
      "slug": "genshin-impact",
      "name": "Genshin Impact"
    },
    {
      "slug": "honkai-star-rail",
      "name": "Honkai: Star Rail"
    },
    {
      "slug": "wuthering-waves",
      "name": "Wuthering Waves"
    },
    {
      "slug": "zenless-zone-zero",
      "name": "Zenless Zone Zero"
    },
    {
      "slug": "neverness-to-everness",
      "name": "Neverness to Everness"
    },
    {
      "slug": "arknights-endfield",
      "name": "Arknights: Endfield"
    },
    {
      "slug": "aniimo",
      "name": "Aniimo"
    },
    {
      "slug": "silver-palace",
      "name": "Silver Palace"
    }
  ],
  "products": [
    {
      "id": "genshin-impact-unicore",
      "name": "UNICORE",
      "game_slug": "genshin-impact",
      "game": "Genshin Impact",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "UNICORE",
      "dashboard_url": "https://dash.unicore.cloud",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "genshin-impact-unicore-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 28.9,
          "price_formatted": "R$ 28,90",
          "stock_count": 7,
          "in_stock": true
        },
        {
          "id": "genshin-impact-unicore-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 48.9,
          "price_formatted": "R$ 48,90",
          "stock_count": 3,
          "in_stock": true
        },
        {
          "id": "genshin-impact-unicore-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 97.9,
          "price_formatted": "R$ 97,90",
          "stock_count": 2,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "genshin-impact-addict",
      "name": "ADDICT",
      "game_slug": "genshin-impact",
      "game": "Genshin Impact",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "ANTIADDICT",
      "dashboard_url": "https://antiaddict.dpdns.org",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "genshin-impact-addict-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 17.9,
          "price_formatted": "R$ 17,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "genshin-impact-addict-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 22.9,
          "price_formatted": "R$ 22,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "genshin-impact-addict-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 33.9,
          "price_formatted": "R$ 33,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "genshin-impact-addict-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 87.9,
          "price_formatted": "R$ 87,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "genshin-impact-addict-mobile-addon",
          "label": "MOBILE ADDON",
          "platform": "Mobile",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "genshin-impact-shika-mobile",
      "name": "SHIKA MOBILE",
      "game_slug": "genshin-impact",
      "game": "Genshin Impact",
      "platform": "Mobile",
      "status": "atualizado",
      "api_code": "SHIKAM",
      "dashboard_url": "https://shikahub.org",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "genshin-impact-shika-mobile-3-dias",
          "label": "3 DIAS",
          "platform": "Mobile",
          "price_brl": 22.9,
          "price_formatted": "R$ 22,90",
          "stock_count": 14,
          "in_stock": true
        },
        {
          "id": "genshin-impact-shika-mobile-7-dias",
          "label": "7 DIAS",
          "platform": "Mobile",
          "price_brl": 35.9,
          "price_formatted": "R$ 35,90",
          "stock_count": 17,
          "in_stock": true
        },
        {
          "id": "genshin-impact-shika-mobile-30-dias",
          "label": "30 DIAS",
          "platform": "Mobile",
          "price_brl": 53.9,
          "price_formatted": "R$ 53,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "genshin-impact-shika-mobile-lifetime",
          "label": "LIFETIME",
          "platform": "Mobile",
          "price_brl": 538.9,
          "price_formatted": "R$ 538,90",
          "stock_count": 2,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "genshin-impact-shika-pc",
      "name": "SHIKA PC",
      "game_slug": "genshin-impact",
      "game": "Genshin Impact",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "SHIKA",
      "dashboard_url": "https://shikahub.org",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "genshin-impact-shika-pc-beta",
          "label": "BETA",
          "platform": "PC",
          "price_brl": 87.9,
          "price_formatted": "R$ 87,90",
          "stock_count": 3,
          "in_stock": true
        },
        {
          "id": "genshin-impact-shika-pc-alpha-7-days",
          "label": "ALPHA 7 DAYS",
          "platform": "PC",
          "price_brl": 39.9,
          "price_formatted": "R$ 39,90",
          "stock_count": 9,
          "in_stock": true
        },
        {
          "id": "genshin-impact-shika-pc-alpha-30-days",
          "label": "ALPHA 30 DAYS",
          "platform": "PC",
          "price_brl": 87.9,
          "price_formatted": "R$ 87,90",
          "stock_count": 14,
          "in_stock": true
        },
        {
          "id": "genshin-impact-shika-pc-alpha-lifetime",
          "label": "ALPHA LIFETIME",
          "platform": "PC",
          "price_brl": 560.9,
          "price_formatted": "R$ 560,90",
          "stock_count": 2,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "genshin-impact-minty-gi",
      "name": "MINTY GI",
      "game_slug": "genshin-impact",
      "game": "Genshin Impact",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MGI",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "genshin-impact-minty-gi-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 21.9,
          "price_formatted": "R$ 21,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "genshin-impact-minty-gi-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "genshin-impact-minty-gi-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "honkai-star-rail-minty-sr",
      "name": "MINTY-SR",
      "game_slug": "honkai-star-rail",
      "game": "Honkai: Star Rail",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MINTYSR",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "honkai-star-rail-minty-sr-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 15.9,
          "price_formatted": "R$ 15,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "honkai-star-rail-minty-sr-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 21.9,
          "price_formatted": "R$ 21,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "honkai-star-rail-minty-sr-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "honkai-star-rail-unistar",
      "name": "UNISTAR",
      "game_slug": "honkai-star-rail",
      "game": "Honkai: Star Rail",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "UNISTAR",
      "dashboard_url": "https://dash.unicore.cloud",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "honkai-star-rail-unistar-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 18.9,
          "price_formatted": "R$ 18,90",
          "stock_count": 3,
          "in_stock": true
        },
        {
          "id": "honkai-star-rail-unistar-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 3,
          "in_stock": true
        },
        {
          "id": "honkai-star-rail-unistar-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 48.9,
          "price_formatted": "R$ 48,90",
          "stock_count": 4,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "honkai-star-rail-meme-mobile-shika",
      "name": "MEME Mobile (SHIKA)",
      "game_slug": "honkai-star-rail",
      "game": "Honkai: Star Rail",
      "platform": "Mobile",
      "status": "atualizado",
      "api_code": "MEME",
      "dashboard_url": "https://shikahub.org",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "honkai-star-rail-meme-mobile-shika-1-dia",
          "label": "1 DIA",
          "platform": "Mobile",
          "price_brl": 17.9,
          "price_formatted": "R$ 17,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "honkai-star-rail-meme-mobile-shika-7-dias",
          "label": "7 DIAS",
          "platform": "Mobile",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "honkai-star-rail-meme-mobile-shika-30-dias",
          "label": "30 DIAS",
          "platform": "Mobile",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 20,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "wuthering-waves-uniwaves",
      "name": "UNIWAVES",
      "game_slug": "wuthering-waves",
      "game": "Wuthering Waves",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "UNIWAVES",
      "dashboard_url": "https://dash.unicore.cloud",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "wuthering-waves-uniwaves-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 0,
          "in_stock": false
        },
        {
          "id": "wuthering-waves-uniwaves-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 35.9,
          "price_formatted": "R$ 35,90",
          "stock_count": 0,
          "in_stock": false
        },
        {
          "id": "wuthering-waves-uniwaves-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 74.9,
          "price_formatted": "R$ 74,90",
          "stock_count": 0,
          "in_stock": false
        }
      ],
      "active": true
    },
    {
      "id": "wuthering-waves-kittenwaves",
      "name": "KITTENWAVES",
      "game_slug": "wuthering-waves",
      "game": "Wuthering Waves",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "KITTENWAVES",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "wuthering-waves-kittenwaves-lifetime",
          "label": "LIFETIME",
          "platform": "PC",
          "price_brl": 134.9,
          "price_formatted": "R$ 134,90",
          "stock_count": 3,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "wuthering-waves-slash",
      "name": "SLASH",
      "game_slug": "wuthering-waves",
      "game": "Wuthering Waves",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "SLASH",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "wuthering-waves-slash-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 20.9,
          "price_formatted": "R$ 20,90",
          "stock_count": 16,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-slash-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-slash-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 53.9,
          "price_formatted": "R$ 53,90",
          "stock_count": 31,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-slash-lifetime",
          "label": "LIFETIME",
          "platform": "PC",
          "price_brl": 1121.9,
          "price_formatted": "R$ 1.121,90",
          "stock_count": 0,
          "in_stock": false
        }
      ],
      "active": true
    },
    {
      "id": "wuthering-waves-torako",
      "name": "TORAKO",
      "game_slug": "wuthering-waves",
      "game": "Wuthering Waves",
      "platform": "Mobile",
      "status": "atualizado",
      "api_code": "TORAKO",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "wuthering-waves-torako-1-dia",
          "label": "1 DIA",
          "platform": "Mobile",
          "price_brl": 22.9,
          "price_formatted": "R$ 22,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-torako-7-dias",
          "label": "7 DIAS",
          "platform": "Mobile",
          "price_brl": 34.9,
          "price_formatted": "R$ 34,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-torako-30-dias",
          "label": "30 DIAS",
          "platform": "Mobile",
          "price_brl": 67.9,
          "price_formatted": "R$ 67,90",
          "stock_count": 19,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "wuthering-waves-torako-pc",
      "name": "TORAKO PC",
      "game_slug": "wuthering-waves",
      "game": "Wuthering Waves",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "TORAKOPC",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "wuthering-waves-torako-pc-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 22.9,
          "price_formatted": "R$ 22,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-torako-pc-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 34.9,
          "price_formatted": "R$ 34,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-torako-pc-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 67.9,
          "price_formatted": "R$ 67,90",
          "stock_count": 20,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "wuthering-waves-echo",
      "name": "ECHO",
      "game_slug": "wuthering-waves",
      "game": "Wuthering Waves",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "ECHO",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "wuthering-waves-echo-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 14.9,
          "price_formatted": "R$ 14,90",
          "stock_count": 2,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-echo-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 20.9,
          "price_formatted": "R$ 20,90",
          "stock_count": 4,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-echo-14-dias",
          "label": "14 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 8,
          "in_stock": true
        },
        {
          "id": "wuthering-waves-echo-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 56.9,
          "price_formatted": "R$ 56,90",
          "stock_count": 7,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "zenless-zone-zero-minty-zzz",
      "name": "MINTY ZZZ",
      "game_slug": "zenless-zone-zero",
      "game": "Zenless Zone Zero",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MINTYZZZ",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "zenless-zone-zero-minty-zzz-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 15.9,
          "price_formatted": "R$ 15,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "zenless-zone-zero-minty-zzz-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 21.9,
          "price_formatted": "R$ 21,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "zenless-zone-zero-minty-zzz-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "zenless-zone-zero-minty-zzz-mobile",
      "name": "MINTY ZZZ MOBILE",
      "game_slug": "zenless-zone-zero",
      "game": "Zenless Zone Zero",
      "platform": "Mobile",
      "status": "atualizado",
      "api_code": "ZZZM",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "zenless-zone-zero-minty-zzz-mobile-1-dia",
          "label": "1 DIA",
          "platform": "Mobile",
          "price_brl": 15.9,
          "price_formatted": "R$ 15,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "zenless-zone-zero-minty-zzz-mobile-7-dias",
          "label": "7 DIAS",
          "platform": "Mobile",
          "price_brl": 21.9,
          "price_formatted": "R$ 21,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "zenless-zone-zero-minty-zzz-mobile-30-dias",
          "label": "30 DIAS",
          "platform": "Mobile",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "zenless-zone-zero-unizone",
      "name": "UNIZONE",
      "game_slug": "zenless-zone-zero",
      "game": "Zenless Zone Zero",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "UNIZONE",
      "dashboard_url": "https://dash.unicore.cloud",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "zenless-zone-zero-unizone-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 0,
          "in_stock": false
        },
        {
          "id": "zenless-zone-zero-unizone-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 35.9,
          "price_formatted": "R$ 35,90",
          "stock_count": 2,
          "in_stock": true
        },
        {
          "id": "zenless-zone-zero-unizone-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 74.9,
          "price_formatted": "R$ 74,90",
          "stock_count": 6,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "neverness-to-everness-minty-nte",
      "name": "MINTY NTE",
      "game_slug": "neverness-to-everness",
      "game": "Neverness to Everness",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MINTYNTE",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "neverness-to-everness-minty-nte-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 17.9,
          "price_formatted": "R$ 17,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "neverness-to-everness-minty-nte-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "neverness-to-everness-minty-nte-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "neverness-to-everness-uninte",
      "name": "UNINTE",
      "game_slug": "neverness-to-everness",
      "game": "Neverness to Everness",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "UNINTE",
      "dashboard_url": "https://dash.unicore.cloud",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "neverness-to-everness-uninte-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 28.9,
          "price_formatted": "R$ 28,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "neverness-to-everness-uninte-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 48.9,
          "price_formatted": "R$ 48,90",
          "stock_count": 3,
          "in_stock": true
        },
        {
          "id": "neverness-to-everness-uninte-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 97.9,
          "price_formatted": "R$ 97,90",
          "stock_count": 3,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "neverness-to-everness-lumen-nte",
      "name": "LUMEN NTE",
      "game_slug": "neverness-to-everness",
      "game": "Neverness to Everness",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "LUMENNTE",
      "dashboard_url": "https://lumencloud.space",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "neverness-to-everness-lumen-nte-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 1,
          "in_stock": true
        },
        {
          "id": "neverness-to-everness-lumen-nte-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 37.9,
          "price_formatted": "R$ 37,90",
          "stock_count": 0,
          "in_stock": false
        },
        {
          "id": "neverness-to-everness-lumen-nte-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 89.9,
          "price_formatted": "R$ 89,90",
          "stock_count": 0,
          "in_stock": false
        }
      ],
      "active": true
    },
    {
      "id": "arknights-endfield-uniendfield",
      "name": "UNIENDFIELD",
      "game_slug": "arknights-endfield",
      "game": "Arknights: Endfield",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "UNIENDFIELD",
      "dashboard_url": "https://dash.unicore.cloud",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "arknights-endfield-uniendfield-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 6,
          "in_stock": true
        },
        {
          "id": "arknights-endfield-uniendfield-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 35.9,
          "price_formatted": "R$ 35,90",
          "stock_count": 4,
          "in_stock": true
        },
        {
          "id": "arknights-endfield-uniendfield-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 74.9,
          "price_formatted": "R$ 74,90",
          "stock_count": 7,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "arknights-endfield-minty-ae",
      "name": "MINTY-AE",
      "game_slug": "arknights-endfield",
      "game": "Arknights: Endfield",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MINTY-AE",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "arknights-endfield-minty-ae-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 17.9,
          "price_formatted": "R$ 17,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "arknights-endfield-minty-ae-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "arknights-endfield-minty-ae-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 38.9,
          "price_formatted": "R$ 38,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "arknights-endfield-kittefield",
      "name": "KITTEFIELD",
      "game_slug": "arknights-endfield",
      "game": "Arknights: Endfield",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "KITTEFIELD",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "arknights-endfield-kittefield-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 134.9,
          "price_formatted": "R$ 134,90",
          "stock_count": 1,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "arknights-endfield-lumen-ae",
      "name": "LUMEN AE",
      "game_slug": "arknights-endfield",
      "game": "Arknights: Endfield",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "LUMENAE",
      "dashboard_url": "https://lumencloud.space",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "arknights-endfield-lumen-ae-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 1,
          "in_stock": true
        },
        {
          "id": "arknights-endfield-lumen-ae-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 52.9,
          "price_formatted": "R$ 52,90",
          "stock_count": 1,
          "in_stock": true
        },
        {
          "id": "arknights-endfield-lumen-ae-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 97.9,
          "price_formatted": "R$ 97,90",
          "stock_count": 2,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "aniimo-aniimi",
      "name": "ANIIMI",
      "game_slug": "aniimo",
      "game": "Aniimo",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "ANIIMI",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "aniimo-aniimi-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 18.9,
          "price_formatted": "R$ 18,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "aniimo-aniimi-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "aniimo-aniimi-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 58.9,
          "price_formatted": "R$ 58,90",
          "stock_count": 20,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "aniimo-unianiimo",
      "name": "UNIANIIMO",
      "game_slug": "aniimo",
      "game": "Aniimo",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "UNIANIIMO",
      "dashboard_url": "https://dash.unicore.cloud",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "aniimo-unianiimo-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 4,
          "in_stock": true
        },
        {
          "id": "aniimo-unianiimo-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 35.9,
          "price_formatted": "R$ 35,90",
          "stock_count": 1,
          "in_stock": true
        },
        {
          "id": "aniimo-unianiimo-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 74.9,
          "price_formatted": "R$ 74,90",
          "stock_count": 1,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "silver-palace-mitsu-sp-pc",
      "name": "MITSU - SP (PC)",
      "game_slug": "silver-palace",
      "game": "Silver Palace",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MITSUSP",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "silver-palace-mitsu-sp-pc-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 14,
          "in_stock": true
        },
        {
          "id": "silver-palace-mitsu-sp-pc-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "silver-palace-mitsu-sp-pc-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 15,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "silver-palace-mitsu-sp-mobile",
      "name": "MITSU - SP (MOBILE)",
      "game_slug": "silver-palace",
      "game": "Silver Palace",
      "platform": "Mobile",
      "status": "atualizado",
      "api_code": "MITSUSPM",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "silver-palace-mitsu-sp-mobile-3-dias",
          "label": "3 DIAS",
          "platform": "Mobile",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "silver-palace-mitsu-sp-mobile-7-dias",
          "label": "7 DIAS",
          "platform": "Mobile",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "silver-palace-mitsu-sp-mobile-30-dias",
          "label": "30 DIAS",
          "platform": "Mobile",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 18,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "silver-palace-kittenpalace",
      "name": "KITTENPALACE",
      "game_slug": "silver-palace",
      "game": "Silver Palace",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "KITTENPALACE",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "silver-palace-kittenpalace-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 63.9,
          "price_formatted": "R$ 63,90",
          "stock_count": 10,
          "in_stock": true
        },
        {
          "id": "silver-palace-kittenpalace-lifetime",
          "label": "LIFETIME",
          "platform": "PC",
          "price_brl": 157.9,
          "price_formatted": "R$ 157,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "silver-palace-minty-sp",
      "name": "MINTY - SP",
      "game_slug": "silver-palace",
      "game": "Silver Palace",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MINTY-SP",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "silver-palace-minty-sp-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 18.9,
          "price_formatted": "R$ 18,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "silver-palace-minty-sp-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "silver-palace-minty-sp-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "silver-palace-unisp",
      "name": "UNISP",
      "game_slug": "silver-palace",
      "game": "Silver Palace",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "UNISP",
      "dashboard_url": "https://dash.unicore.cloud",
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "variants": [
        {
          "id": "silver-palace-unisp-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "silver-palace-unisp-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 35.9,
          "price_formatted": "R$ 35,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "silver-palace-unisp-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 74.9,
          "price_formatted": "R$ 74,90",
          "stock_count": 5,
          "in_stock": true
        }
      ],
      "active": true
    },
    {
      "id": "api-anko",
      "name": "ANKO",
      "game_slug": "arknights-endfield",
      "game": "Arknights: Endfield",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "ANKO",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-anko-trial-key",
          "label": "TRIAL KEY",
          "platform": "PC",
          "price_brl": 10.9,
          "price_formatted": "R$ 10,90",
          "stock_count": 50,
          "in_stock": true
        },
        {
          "id": "api-anko-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 16.9,
          "price_formatted": "R$ 16,90",
          "stock_count": 10,
          "in_stock": true
        },
        {
          "id": "api-anko-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 22.9,
          "price_formatted": "R$ 22,90",
          "stock_count": 10,
          "in_stock": true
        },
        {
          "id": "api-anko-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 32.9,
          "price_formatted": "R$ 32,90",
          "stock_count": 10,
          "in_stock": true
        },
        {
          "id": "api-anko-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 52.9,
          "price_formatted": "R$ 52,90",
          "stock_count": 10,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-chiharu",
      "name": "CHIHARU",
      "game_slug": "zenless-zone-zero",
      "game": "Zenless Zone Zero",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "CHIHARU",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-chiharu-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 18.9,
          "price_formatted": "R$ 18,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-chiharu-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-chiharu-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 19,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-chiharum",
      "name": "CHIHARUM",
      "game_slug": "zenless-zone-zero",
      "game": "Zenless Zone Zero",
      "platform": "Mobile",
      "status": "atualizado",
      "api_code": "CHIHARUM",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-chiharum-1-dia",
          "label": "1 DIA",
          "platform": "Mobile",
          "price_brl": 17.9,
          "price_formatted": "R$ 17,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-chiharum-7-dias",
          "label": "7 DIAS",
          "platform": "Mobile",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-chiharum-30-dias",
          "label": "30 DIAS",
          "platform": "Mobile",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 20,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-echo2",
      "name": "ECHO2",
      "game_slug": "wuthering-waves",
      "game": "Wuthering Waves",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "ECHO2",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-echo2-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 15.9,
          "price_formatted": "R$ 15,90",
          "stock_count": 3,
          "in_stock": true
        },
        {
          "id": "api-echo2-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 2,
          "in_stock": true
        },
        {
          "id": "api-echo2-14-dias",
          "label": "14 DIAS",
          "platform": "PC",
          "price_brl": 35.9,
          "price_formatted": "R$ 35,90",
          "stock_count": 2,
          "in_stock": true
        },
        {
          "id": "api-echo2-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 71.9,
          "price_formatted": "R$ 71,90",
          "stock_count": 5,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-kinu",
      "name": "KINU",
      "game_slug": "neverness-to-everness",
      "game": "Neverness to Everness",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "KINU",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-kinu-trial-key",
          "label": "TRIAL KEY",
          "platform": "PC",
          "price_brl": 10.9,
          "price_formatted": "R$ 10,90",
          "stock_count": 47,
          "in_stock": true
        },
        {
          "id": "api-kinu-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 16.9,
          "price_formatted": "R$ 16,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-kinu-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 22.9,
          "price_formatted": "R$ 22,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-kinu-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 32.9,
          "price_formatted": "R$ 32,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-kinu-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 52.9,
          "price_formatted": "R$ 52,90",
          "stock_count": 20,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-kinum",
      "name": "KINUM",
      "game_slug": "neverness-to-everness",
      "game": "Neverness to Everness",
      "platform": "Mobile",
      "status": "atualizado",
      "api_code": "KINUM",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-kinum-3-dias",
          "label": "3 DIAS",
          "platform": "Mobile",
          "price_brl": 25.9,
          "price_formatted": "R$ 25,90",
          "stock_count": 30,
          "in_stock": true
        },
        {
          "id": "api-kinum-7-dias",
          "label": "7 DIAS",
          "platform": "Mobile",
          "price_brl": 35.9,
          "price_formatted": "R$ 35,90",
          "stock_count": 30,
          "in_stock": true
        },
        {
          "id": "api-kinum-30-dias",
          "label": "30 DIAS",
          "platform": "Mobile",
          "price_brl": 58.9,
          "price_formatted": "R$ 58,90",
          "stock_count": 29,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-konoka",
      "name": "KONOKA",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "KONOKA",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-konoka-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 14.9,
          "price_formatted": "R$ 14,90",
          "stock_count": 3,
          "in_stock": true
        },
        {
          "id": "api-konoka-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 20.9,
          "price_formatted": "R$ 20,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-konoka-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 24.9,
          "price_formatted": "R$ 24,90",
          "stock_count": 2,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-lumends",
      "name": "LUMENDS",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "LUMENDS",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-lumends-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 1,
          "in_stock": true
        },
        {
          "id": "api-lumends-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 52.9,
          "price_formatted": "R$ 52,90",
          "stock_count": 2,
          "in_stock": true
        },
        {
          "id": "api-lumends-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 93.9,
          "price_formatted": "R$ 93,90",
          "stock_count": 2,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-lumenmsd",
      "name": "LUMENMSD",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "LUMENMSD",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-lumenmsd-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 2,
          "in_stock": true
        },
        {
          "id": "api-lumenmsd-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 43.9,
          "price_formatted": "R$ 43,90",
          "stock_count": 2,
          "in_stock": true
        },
        {
          "id": "api-lumenmsd-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 63.9,
          "price_formatted": "R$ 63,90",
          "stock_count": 2,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-lumensla",
      "name": "LUMENSLA",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "LUMENSLA",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-lumensla-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 1,
          "in_stock": true
        },
        {
          "id": "api-lumensla-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 59.9,
          "price_formatted": "R$ 59,90",
          "stock_count": 1,
          "in_stock": true
        },
        {
          "id": "api-lumensla-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 104.9,
          "price_formatted": "R$ 104,90",
          "stock_count": 2,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-minty-ap",
      "name": "MINTY-AP",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MINTY-AP",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-minty-ap-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 15.9,
          "price_formatted": "R$ 15,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-minty-ap-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 21.9,
          "price_formatted": "R$ 21,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-minty-ap-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 5,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-minty-pp",
      "name": "MINTY-PP",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MINTY-PP",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-minty-pp-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 15.9,
          "price_formatted": "R$ 15,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-minty-pp-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 21.9,
          "price_formatted": "R$ 21,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-minty-pp-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 5,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-minty-ss",
      "name": "MINTY-SS",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MINTY-SS",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-minty-ss-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 13.9,
          "price_formatted": "R$ 13,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-minty-ss-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-minty-ss-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 34.9,
          "price_formatted": "R$ 34,90",
          "stock_count": 5,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-minty-tof",
      "name": "MINTY-TOF",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MINTY-TOF",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-minty-tof-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 15.9,
          "price_formatted": "R$ 15,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-minty-tof-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 21.9,
          "price_formatted": "R$ 21,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-minty-tof-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 5,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-mitsu",
      "name": "MITSU",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MITSU",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-mitsu-30-days-lite",
          "label": "30 DAYS LITE",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 10,
          "in_stock": true
        },
        {
          "id": "api-mitsu-3-days-standard",
          "label": "3 DAYS STANDARD",
          "platform": "PC",
          "price_brl": 28.9,
          "price_formatted": "R$ 28,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-mitsu-7-days-standard",
          "label": "7 DAYS STANDARD",
          "platform": "PC",
          "price_brl": 43.9,
          "price_formatted": "R$ 43,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-mitsu-30-days-standard",
          "label": "30 DAYS STANDARD",
          "platform": "PC",
          "price_brl": 72.9,
          "price_formatted": "R$ 72,90",
          "stock_count": 22,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-mitsuap",
      "name": "MITSUAP",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MITSUAP",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-mitsuap-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-mitsuap-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "api-mitsuap-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 19,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-mitsupp",
      "name": "MITSUPP",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "MITSUPP",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-mitsupp-3-dias",
          "label": "3 DIAS",
          "platform": "PC",
          "price_brl": 23.9,
          "price_formatted": "R$ 23,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "api-mitsupp-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-mitsupp-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 44.9,
          "price_formatted": "R$ 44,90",
          "stock_count": 20,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-neji",
      "name": "NEJI",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "NEJI",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-neji-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 17.9,
          "price_formatted": "R$ 17,90",
          "stock_count": 48,
          "in_stock": true
        },
        {
          "id": "api-neji-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 25.9,
          "price_formatted": "R$ 25,90",
          "stock_count": 49,
          "in_stock": true
        },
        {
          "id": "api-neji-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 33.9,
          "price_formatted": "R$ 33,90",
          "stock_count": 46,
          "in_stock": true
        },
        {
          "id": "api-neji-lifetime",
          "label": "LIFETIME",
          "platform": "PC",
          "price_brl": 224.9,
          "price_formatted": "R$ 224,90",
          "stock_count": 5,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-nerumobile",
      "name": "NERUMOBILE",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "Mobile",
      "status": "atualizado",
      "api_code": "NERUMOBILE",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-nerumobile-1-dia",
          "label": "1 DIA",
          "platform": "Mobile",
          "price_brl": 20.9,
          "price_formatted": "R$ 20,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-nerumobile-7-dias",
          "label": "7 DIAS",
          "platform": "Mobile",
          "price_brl": 30.9,
          "price_formatted": "R$ 30,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-nerumobile-30-dias",
          "label": "30 DIAS",
          "platform": "Mobile",
          "price_brl": 58.9,
          "price_formatted": "R$ 58,90",
          "stock_count": 20,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-shibal",
      "name": "SHIBAL",
      "game_slug": "genshin-impact",
      "game": "Genshin Impact",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "SHIBAL",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-shibal-access-code",
          "label": "ACCESS CODE",
          "platform": "PC",
          "price_brl": 41.9,
          "price_formatted": "R$ 41,90",
          "stock_count": 1,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-shikaios",
      "name": "SHIKAIOS",
      "game_slug": "genshin-impact",
      "game": "Genshin Impact",
      "platform": "iOS",
      "status": "atualizado",
      "api_code": "SHIKAIOS",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-shikaios-3-dias",
          "label": "3 DIAS",
          "platform": "iOS",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 19,
          "in_stock": true
        },
        {
          "id": "api-shikaios-7-dias",
          "label": "7 DIAS",
          "platform": "iOS",
          "price_brl": 37.9,
          "price_formatted": "R$ 37,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-shikaios-30-dias",
          "label": "30 DIAS",
          "platform": "iOS",
          "price_brl": 80.9,
          "price_formatted": "R$ 80,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-shikaios-iphone-1-month-warranty",
          "label": "IPHONE 1 MONTH WARRANTY",
          "platform": "iOS",
          "price_brl": 25.9,
          "price_formatted": "R$ 25,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-shikaios-iphone-2-month-warranty",
          "label": "IPHONE 2 MONTH WARRANTY",
          "platform": "iOS",
          "price_brl": 32.9,
          "price_formatted": "R$ 32,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-shikaios-iphone-3-month-warranty",
          "label": "IPHONE 3 MONTH WARRANTY",
          "platform": "iOS",
          "price_brl": 38.9,
          "price_formatted": "R$ 38,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-shikaios-iphone-6-month-warranty",
          "label": "IPHONE 6 MONTH WARRANTY",
          "platform": "iOS",
          "price_brl": 49.9,
          "price_formatted": "R$ 49,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-shikaios-iphone-10-month-warranty",
          "label": "IPHONE 10 MONTH WARRANTY",
          "platform": "iOS",
          "price_brl": 65.9,
          "price_formatted": "R$ 65,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-shikaios-ipad-10-month-warranty",
          "label": "IPAD 10 MONTH WARRANTY",
          "platform": "iOS",
          "price_brl": 35.9,
          "price_formatted": "R$ 35,90",
          "stock_count": 5,
          "in_stock": true
        },
        {
          "id": "api-shikaios-iphone-lifetime-warranty",
          "label": "IPHONE LIFETIME WARRANTY",
          "platform": "iOS",
          "price_brl": 90.9,
          "price_formatted": "R$ 90,90",
          "stock_count": 4,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-ukaimobile",
      "name": "UKAIMOBILE",
      "game_slug": "aniimo",
      "game": "Aniimo",
      "platform": "Mobile",
      "status": "atualizado",
      "api_code": "UKAIMOBILE",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-ukaimobile-1-dia",
          "label": "1 DIA",
          "platform": "Mobile",
          "price_brl": 18.9,
          "price_formatted": "R$ 18,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-ukaimobile-7-dias",
          "label": "7 DIAS",
          "platform": "Mobile",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 20,
          "in_stock": true
        },
        {
          "id": "api-ukaimobile-30-dias",
          "label": "30 DIAS",
          "platform": "Mobile",
          "price_brl": 58.9,
          "price_formatted": "R$ 58,90",
          "stock_count": 20,
          "in_stock": true
        }
      ]
    },
    {
      "id": "api-unids",
      "name": "UNIDS",
      "game_slug": "outros-api",
      "game": "Catálogo API (Outros)",
      "platform": "PC",
      "status": "atualizado",
      "api_code": "UNIDS",
      "dashboard_url": null,
      "docs_url": "https://docs.schvis.com/pt-BR/",
      "active": false,
      "variants": [
        {
          "id": "api-unids-1-dia",
          "label": "1 DIA",
          "platform": "PC",
          "price_brl": 18.9,
          "price_formatted": "R$ 18,90",
          "stock_count": 7,
          "in_stock": true
        },
        {
          "id": "api-unids-7-dias",
          "label": "7 DIAS",
          "platform": "PC",
          "price_brl": 27.9,
          "price_formatted": "R$ 27,90",
          "stock_count": 4,
          "in_stock": true
        },
        {
          "id": "api-unids-30-dias",
          "label": "30 DIAS",
          "platform": "PC",
          "price_brl": 48.9,
          "price_formatted": "R$ 48,90",
          "stock_count": 6,
          "in_stock": true
        }
      ]
    }
  ]
};
