import React from "react";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import "./Footer.css";
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <div className="footer_outer_containear">
      <div className="footer_inner-containear">
        <div className="footer_icons">
          <FacebookOutlinedIcon />
          <InstagramIcon />
          <YouTubeIcon />
        </div>
        <div className="footer_data">
          <ul>
            <li>{t('audio_descriptions') || 'Audio Descriptions'}</li>
            <li>{t('investor_relations') || 'Investor Relations'}</li>
            <li>{t('legal_notice') || 'Legal Notice'}</li>
          </ul>
          <ul>
            <li>{t('help_center') || 'Help Center'}</li>
            <li>{t('jobs') || 'Jobs'}</li>
            <li>{t('cookie_preferences') || 'Cookie Preferences'}</li>
          </ul>
          <ul>
            <li>{t('gift_card') || 'Gift Card'}</li>
            <li>{t('terms_of_use') || 'Terms of Use'}</li>
            <li>{t('corporate_information') || 'Corporate Information'}</li>
          </ul>
          <ul>
            <li>{t('media_center') || 'Media Center'}</li>
            <li>{t('privacy') || 'Privacy'}</li>
            <li>{t('contact') || 'Contact'}</li>
          </ul>
        </div>
        <div className="service_code">
          <p>{t('service_code') || 'Service Code'}</p>
        </div>
        <div className="copy_write">&copy; 1997-2025 Netflix, Inc.</div>
      </div>
    </div>
  );
};

export default Footer;
