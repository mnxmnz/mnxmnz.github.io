import Hotjar from '@hotjar/browser';
import GoogleAnalytics from 'react-ga4';

if (location.origin === import.meta.env.SITE) {
  const googleMeasurementId = 'G-Y3YYFYX8JP';
  const hotjarSiteId = 3_147_203;
  const hotjarSnippetVersion = 6;

  GoogleAnalytics.initialize(googleMeasurementId);
  Hotjar.init(hotjarSiteId, hotjarSnippetVersion);
}
