import * as migration_20261006_141524_baseline from './20261006_141524_baseline';
import * as migration_20261006_141525_enable_rls from './20261006_141525_enable_rls';
import * as migration_20261006_144657_add_user_role from './20261006_144657_add_user_role';
import * as migration_20261007_135743_t006_globals from './20261007_135743_t006_globals';
import * as migration_20261007_140638_t007_collections from './20261007_140638_t007_collections';
import * as migration_20261007_144302_t011_copy_fields from './20261007_144302_t011_copy_fields';
import * as migration_20261007_144558_t011_content from './20261007_144558_t011_content';
import * as migration_20261007_174846_t008_form_submissions from './20261007_174846_t008_form_submissions';
import * as migration_20261007_190003_donation_checkout_item from './20261007_190003_donation_checkout_item';
import * as migration_20261008_163317_partners_order_logo_grid_display from './20261008_163317_partners_order_logo_grid_display';
import * as migration_20261008_170000_release_1_content from './20261008_170000_release_1_content';
import * as migration_20261008_174216_plausible_domain from './20261008_174216_plausible_domain';
import * as migration_20261008_175856_plausible_host from './20261008_175856_plausible_host';
import * as migration_20261008_180000_plausible_legal_copy from './20261008_180000_plausible_legal_copy';
import * as migration_20261009_120000_rate_limits from './20261009_120000_rate_limits';
import * as migration_20261009_130000_forms_content from './20261009_130000_forms_content';
import * as migration_20261009_130420_hero_and_card_links from './20261009_130420_hero_and_card_links';
import * as migration_20261009_140000_summit_week_content from './20261009_140000_summit_week_content';
import * as migration_20261009_200000_restore_home from './20261009_200000_restore_home';
import * as migration_20261009_201942 from './20261009_201942';
import * as migration_20261009_204442_team from './20261009_204442_team';
import * as migration_20261009_210000_hosting_and_cookie_copy from './20261009_210000_hosting_and_cookie_copy';
import * as migration_20261009_220000_team_content from './20261009_220000_team_content';
import * as migration_20261009_230000_team_position from './20261009_230000_team_position';
import * as migration_20261013_024300 from './20261013_024300';
import * as migration_20261013_191636_events_block from './20261013_191636_events_block';
import * as migration_20261013_200000_events_content from './20261013_200000_events_content';
import * as migration_20261028_181735 from './20261028_181735';
import * as migration_20261028_190000_approach_content from './20261028_190000_approach_content';
import * as migration_20261102_130803_programme from './20261102_130803_programme';
import * as migration_20261102_140000_programme_content from './20261102_140000_programme_content';
import * as migration_20261102_150000_suriname_host_country from './20261102_150000_suriname_host_country';
import * as migration_20261103_144732 from './20261103_144732';
import * as migration_20261103_150000_programme_sessions from './20261103_150000_programme_sessions';
import * as migration_20261103_163302 from './20261103_163302';
import * as migration_20261103_163400_summit_week_content from './20261103_163400_summit_week_content';
import * as migration_20261103_170000_programme_descriptions from './20261103_170000_programme_descriptions';
import * as migration_20261103_180000_about_partner_link from './20261103_180000_about_partner_link';
import * as migration_20261103_190000_anchor_day_monday from './20261103_190000_anchor_day_monday';
import * as migration_20261104_135427 from './20261104_135427';
import * as migration_20261104_180000_suriname_hybrid from './20261104_180000_suriname_hybrid';
import * as migration_20261104_190000_cayman_usa_sessions from './20261104_190000_cayman_usa_sessions';
import * as migration_20261104_200000_invited_talk_hybrid from './20261104_200000_invited_talk_hybrid';
import * as migration_20261105_120000_relay_and_anchor_day_copy from './20261105_120000_relay_and_anchor_day_copy';
import * as migration_20261105_130000_faq_note_relay_layout from './20261105_130000_faq_note_relay_layout';
import * as migration_20261110_120000_countries_nav from './20261110_120000_countries_nav';
import * as migration_20261110_142800 from './20261110_142800';
import * as migration_20261110_150000_country_pages_content from './20261110_150000_country_pages_content';
import * as migration_20261110_155243 from './20261110_155243';
import * as migration_20261110_155534 from './20261110_155534';
import * as migration_20261110_155550 from './20261110_155550';
import * as migration_20261110_155600 from './20261110_155600';
import * as migration_20261110_155700 from './20261110_155700';
import * as migration_20261110_160000_country_page_links from './20261110_160000_country_page_links';
import * as migration_20261110_170000_pladrr_page from './20261110_170000_pladrr_page';
import * as migration_20261110_174417 from './20261110_174417';
import * as migration_20261110_180000_pladrr_form_layout from './20261110_180000_pladrr_form_layout';
import * as migration_20261110_190000_pladrr_diagrams from './20261110_190000_pladrr_diagrams';
import * as migration_20261110_193232_country_gallery from './20261110_193232_country_gallery';
import * as migration_20261110_194511_session_country from './20261110_194511_session_country';
import * as migration_20261110_200000_cayman_online_sessions from './20261110_200000_cayman_online_sessions';
import * as migration_20261115_190000_sessions_cta from './20261115_190000_sessions_cta';
import * as migration_20261115_210000_cant_join_live_register from './20261115_210000_cant_join_live_register';
import * as migration_20261119_133812 from './20261119_133812';
import * as migration_20261216_145110 from './20261216_145110';
import * as migration_20261216_150000_pladrr_documents from './20261216_150000_pladrr_documents';

export const migrations = [
  {
    up: migration_20261006_141524_baseline.up,
    down: migration_20261006_141524_baseline.down,
    name: '20261006_141524_baseline',
  },
  {
    up: migration_20261006_141525_enable_rls.up,
    down: migration_20261006_141525_enable_rls.down,
    name: '20261006_141525_enable_rls',
  },
  {
    up: migration_20261006_144657_add_user_role.up,
    down: migration_20261006_144657_add_user_role.down,
    name: '20261006_144657_add_user_role',
  },
  {
    up: migration_20261007_135743_t006_globals.up,
    down: migration_20261007_135743_t006_globals.down,
    name: '20261007_135743_t006_globals',
  },
  {
    up: migration_20261007_140638_t007_collections.up,
    down: migration_20261007_140638_t007_collections.down,
    name: '20261007_140638_t007_collections',
  },
  {
    up: migration_20261007_144302_t011_copy_fields.up,
    down: migration_20261007_144302_t011_copy_fields.down,
    name: '20261007_144302_t011_copy_fields',
  },
  {
    up: migration_20261007_144558_t011_content.up,
    down: migration_20261007_144558_t011_content.down,
    name: '20261007_144558_t011_content',
  },
  {
    up: migration_20261007_174846_t008_form_submissions.up,
    down: migration_20261007_174846_t008_form_submissions.down,
    name: '20261007_174846_t008_form_submissions',
  },
  {
    up: migration_20261007_190003_donation_checkout_item.up,
    down: migration_20261007_190003_donation_checkout_item.down,
    name: '20261007_190003_donation_checkout_item',
  },
  {
    up: migration_20261008_163317_partners_order_logo_grid_display.up,
    down: migration_20261008_163317_partners_order_logo_grid_display.down,
    name: '20261008_163317_partners_order_logo_grid_display',
  },
  {
    up: migration_20261008_170000_release_1_content.up,
    down: migration_20261008_170000_release_1_content.down,
    name: '20261008_170000_release_1_content',
  },
  {
    up: migration_20261008_174216_plausible_domain.up,
    down: migration_20261008_174216_plausible_domain.down,
    name: '20261008_174216_plausible_domain',
  },
  {
    up: migration_20261008_175856_plausible_host.up,
    down: migration_20261008_175856_plausible_host.down,
    name: '20261008_175856_plausible_host',
  },
  {
    up: migration_20261008_180000_plausible_legal_copy.up,
    down: migration_20261008_180000_plausible_legal_copy.down,
    name: '20261008_180000_plausible_legal_copy',
  },
  {
    up: migration_20261009_120000_rate_limits.up,
    down: migration_20261009_120000_rate_limits.down,
    name: '20261009_120000_rate_limits',
  },
  {
    up: migration_20261009_130000_forms_content.up,
    down: migration_20261009_130000_forms_content.down,
    name: '20261009_130000_forms_content',
  },
  {
    up: migration_20261009_130420_hero_and_card_links.up,
    down: migration_20261009_130420_hero_and_card_links.down,
    name: '20261009_130420_hero_and_card_links',
  },
  {
    up: migration_20261009_140000_summit_week_content.up,
    down: migration_20261009_140000_summit_week_content.down,
    name: '20261009_140000_summit_week_content',
  },
  {
    up: migration_20261009_200000_restore_home.up,
    down: migration_20261009_200000_restore_home.down,
    name: '20261009_200000_restore_home',
  },
  {
    up: migration_20261009_201942.up,
    down: migration_20261009_201942.down,
    name: '20261009_201942',
  },
  {
    up: migration_20261009_204442_team.up,
    down: migration_20261009_204442_team.down,
    name: '20261009_204442_team',
  },
  {
    up: migration_20261009_210000_hosting_and_cookie_copy.up,
    down: migration_20261009_210000_hosting_and_cookie_copy.down,
    name: '20261009_210000_hosting_and_cookie_copy',
  },
  {
    up: migration_20261009_220000_team_content.up,
    down: migration_20261009_220000_team_content.down,
    name: '20261009_220000_team_content',
  },
  {
    up: migration_20261009_230000_team_position.up,
    down: migration_20261009_230000_team_position.down,
    name: '20261009_230000_team_position',
  },
  {
    up: migration_20261013_024300.up,
    down: migration_20261013_024300.down,
    name: '20261013_024300',
  },
  {
    up: migration_20261013_191636_events_block.up,
    down: migration_20261013_191636_events_block.down,
    name: '20261013_191636_events_block',
  },
  {
    up: migration_20261013_200000_events_content.up,
    down: migration_20261013_200000_events_content.down,
    name: '20261013_200000_events_content',
  },
  {
    up: migration_20261028_181735.up,
    down: migration_20261028_181735.down,
    name: '20261028_181735',
  },
  {
    up: migration_20261028_190000_approach_content.up,
    down: migration_20261028_190000_approach_content.down,
    name: '20261028_190000_approach_content',
  },
  {
    up: migration_20261102_130803_programme.up,
    down: migration_20261102_130803_programme.down,
    name: '20261102_130803_programme',
  },
  {
    up: migration_20261102_140000_programme_content.up,
    down: migration_20261102_140000_programme_content.down,
    name: '20261102_140000_programme_content',
  },
  {
    up: migration_20261102_150000_suriname_host_country.up,
    down: migration_20261102_150000_suriname_host_country.down,
    name: '20261102_150000_suriname_host_country',
  },
  {
    up: migration_20261103_144732.up,
    down: migration_20261103_144732.down,
    name: '20261103_144732',
  },
  {
    up: migration_20261103_150000_programme_sessions.up,
    down: migration_20261103_150000_programme_sessions.down,
    name: '20261103_150000_programme_sessions',
  },
  {
    up: migration_20261103_163302.up,
    down: migration_20261103_163302.down,
    name: '20261103_163302',
  },
  {
    up: migration_20261103_163400_summit_week_content.up,
    down: migration_20261103_163400_summit_week_content.down,
    name: '20261103_163400_summit_week_content',
  },
  {
    up: migration_20261103_170000_programme_descriptions.up,
    down: migration_20261103_170000_programme_descriptions.down,
    name: '20261103_170000_programme_descriptions',
  },
  {
    up: migration_20261103_180000_about_partner_link.up,
    down: migration_20261103_180000_about_partner_link.down,
    name: '20261103_180000_about_partner_link',
  },
  {
    up: migration_20261103_190000_anchor_day_monday.up,
    down: migration_20261103_190000_anchor_day_monday.down,
    name: '20261103_190000_anchor_day_monday',
  },
  {
    up: migration_20261104_135427.up,
    down: migration_20261104_135427.down,
    name: '20261104_135427',
  },
  {
    up: migration_20261104_180000_suriname_hybrid.up,
    down: migration_20261104_180000_suriname_hybrid.down,
    name: '20261104_180000_suriname_hybrid',
  },
  {
    up: migration_20261104_190000_cayman_usa_sessions.up,
    down: migration_20261104_190000_cayman_usa_sessions.down,
    name: '20261104_190000_cayman_usa_sessions',
  },
  {
    up: migration_20261104_200000_invited_talk_hybrid.up,
    down: migration_20261104_200000_invited_talk_hybrid.down,
    name: '20261104_200000_invited_talk_hybrid',
  },
  {
    up: migration_20261105_120000_relay_and_anchor_day_copy.up,
    down: migration_20261105_120000_relay_and_anchor_day_copy.down,
    name: '20261105_120000_relay_and_anchor_day_copy',
  },
  {
    up: migration_20261105_130000_faq_note_relay_layout.up,
    down: migration_20261105_130000_faq_note_relay_layout.down,
    name: '20261105_130000_faq_note_relay_layout',
  },
  {
    up: migration_20261110_120000_countries_nav.up,
    down: migration_20261110_120000_countries_nav.down,
    name: '20261110_120000_countries_nav',
  },
  {
    up: migration_20261110_142800.up,
    down: migration_20261110_142800.down,
    name: '20261110_142800',
  },
  {
    up: migration_20261110_150000_country_pages_content.up,
    down: migration_20261110_150000_country_pages_content.down,
    name: '20261110_150000_country_pages_content',
  },
  {
    up: migration_20261110_155243.up,
    down: migration_20261110_155243.down,
    name: '20261110_155243',
  },
  {
    up: migration_20261110_155534.up,
    down: migration_20261110_155534.down,
    name: '20261110_155534',
  },
  {
    up: migration_20261110_155550.up,
    down: migration_20261110_155550.down,
    name: '20261110_155550',
  },
  {
    up: migration_20261110_155600.up,
    down: migration_20261110_155600.down,
    name: '20261110_155600',
  },
  {
    up: migration_20261110_155700.up,
    down: migration_20261110_155700.down,
    name: '20261110_155700',
  },
  {
    up: migration_20261110_160000_country_page_links.up,
    down: migration_20261110_160000_country_page_links.down,
    name: '20261110_160000_country_page_links',
  },
  {
    up: migration_20261110_170000_pladrr_page.up,
    down: migration_20261110_170000_pladrr_page.down,
    name: '20261110_170000_pladrr_page',
  },
  {
    up: migration_20261110_174417.up,
    down: migration_20261110_174417.down,
    name: '20261110_174417',
  },
  {
    up: migration_20261110_180000_pladrr_form_layout.up,
    down: migration_20261110_180000_pladrr_form_layout.down,
    name: '20261110_180000_pladrr_form_layout',
  },
  {
    up: migration_20261110_190000_pladrr_diagrams.up,
    down: migration_20261110_190000_pladrr_diagrams.down,
    name: '20261110_190000_pladrr_diagrams',
  },
  {
    up: migration_20261110_193232_country_gallery.up,
    down: migration_20261110_193232_country_gallery.down,
    name: '20261110_193232_country_gallery',
  },
  {
    up: migration_20261110_194511_session_country.up,
    down: migration_20261110_194511_session_country.down,
    name: '20261110_194511_session_country',
  },
  {
    up: migration_20261110_200000_cayman_online_sessions.up,
    down: migration_20261110_200000_cayman_online_sessions.down,
    name: '20261110_200000_cayman_online_sessions',
  },
  {
    up: migration_20261115_190000_sessions_cta.up,
    down: migration_20261115_190000_sessions_cta.down,
    name: '20261115_190000_sessions_cta',
  },
  {
    up: migration_20261115_210000_cant_join_live_register.up,
    down: migration_20261115_210000_cant_join_live_register.down,
    name: '20261115_210000_cant_join_live_register',
  },
  {
    up: migration_20261119_133812.up,
    down: migration_20261119_133812.down,
    name: '20261119_133812',
  },
  {
    up: migration_20261216_145110.up,
    down: migration_20261216_145110.down,
    name: '20261216_145110',
  },
  {
    up: migration_20261216_150000_pladrr_documents.up,
    down: migration_20261216_150000_pladrr_documents.down,
    name: '20261216_150000_pladrr_documents',
  },
];
