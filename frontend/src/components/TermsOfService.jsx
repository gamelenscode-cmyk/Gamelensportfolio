import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import gamlensLogo from '@/assets/images/logo.png';

const sections = [
  {
    title: 'Introduction',
    content: 'Welcome to GameLens. These Terms of Service ("Terms", "Terms of Service") govern your access to and use of the GameLens mobile application, website, software, sports technology services, match-related services, and related products and features (collectively, the "Services"). GameLens provides sports technology and sports intelligence features that may include live scores, match information, player statistics, event detection, match analysis, highlights, video-based analysis, and other sports-related services. By accessing or using GameLens, you acknowledge that you have read, understood, and agreed to these Terms. If you do not agree with these Terms, please do not use the Services.'
  },
  {
    title: 'Eligibility',
    content: 'You must provide accurate information when creating or using a GameLens account. You are responsible for ensuring that your use of GameLens complies with the laws and regulations applicable to you. If you are using GameLens on behalf of a team, academy, venue, organisation, league, or other entity, you confirm that you have the authority to accept these Terms on its behalf. GameLens may restrict or suspend access where required to comply with applicable law, security requirements, or these Terms.'
  },
  {
    title: 'GameLens Account',
    subsections: [
      {
        title: 'Account Responsibility',
        content: 'Certain GameLens features may require you to create an account. You are responsible for: Providing accurate information. Maintaining the security of your account. Keeping your authentication information confidential. Using your account only for lawful purposes. Informing GameLens if you believe your account has been compromised. You are responsible for activities performed through your account unless caused by circumstances outside your reasonable control.'
      },
      {
        title: 'Account Suspension',
        content: 'GameLens may suspend or restrict an account where it reasonably believes that the account is being used for fraud, abuse, security violations, unlawful activity, or violation of these Terms.'
      }
    ]
  },
  {
    title: 'Use of the Services',
    content: 'You agree to use GameLens only for lawful and legitimate purposes. You must not: Use the Services for unlawful activities. Attempt to gain unauthorised access to GameLens systems. Interfere with the operation or security of the Services. Attempt to reverse engineer or compromise the software except where expressly permitted by applicable law. Introduce malicious software, viruses, or harmful code. Abuse, overload, disrupt, or attack the Services. Attempt to access another user\'s account without authorisation. Use automated methods to improperly access or extract data from the Services. Misuse match, player, statistical, video, or other GameLens information. Use the Services in a manner that violates applicable law or third-party rights. GameLens reserves the right to take reasonable action against misuse of the Services.'
  },
  {
    title: 'Sports Information and Statistics',
    content: 'GameLens may provide: Live scores. Match information. Player statistics. Team statistics. Match events. Performance information. Rankings. Match analysis. Highlights. Other sports-related information. Sports information may originate from automated systems, third-party sources, venue systems, cameras, or other data sources. While GameLens aims to provide useful and accurate information, information may occasionally contain errors, delays, omissions, or inaccuracies. Users should not assume that sports information provided through GameLens is guaranteed to be completely accurate or continuously available.'
  },
  {
    title: 'Artificial Intelligence and Computer Vision',
    content: 'GameLens may use artificial intelligence, machine learning, computer vision, and automated processing technologies to analyse sporting activity. Depending on the Service, these systems may analyse or estimate: Players. Ball movement. Sports events. Match events. Player actions. Scores. Game statistics. Other sports-related information. AI-generated or automatically processed results may not always be completely accurate. GameLens is intended to provide sports technology, entertainment, analytics, and related services and should not be relied upon as the sole basis for safety-critical, legal, financial, medical, or other consequential decisions.'
  },
  {
    title: 'Camera and Video Services',
    content: 'GameLens-enabled venues may use cameras to capture sporting activities and people within the camera\'s field of view. Video may be processed for purposes including: Ball tracking. Player detection. Player tracking. Sports event detection. Automated scoring. Match analysis. Statistics generation. Highlight generation. System testing and improvement. Video may be processed locally, transmitted to GameLens servers, or processed through third-party infrastructure depending on the particular GameLens deployment. Where applicable, venue operators may have separate responsibilities relating to notices, permissions, and use of cameras at their premises. Users should follow the applicable rules and requirements of the venue in which GameLens is being used.'
  },
  {
    title: 'User Content',
    content: 'If GameLens allows you to upload, submit, share, or otherwise provide content, you remain responsible for the content you provide. You must not submit content that: Violates applicable law. Infringes intellectual-property rights. Contains malicious software. Contains unlawful or abusive material. Violates another person\'s privacy or rights. Misrepresents another person or organisation. You should only upload or submit content that you have the necessary rights and permissions to use.'
  },
  {
    title: 'Intellectual Property',
    content: 'The GameLens application, website, software, branding, logos, interface design, graphics, text, features, technology, and other original materials are protected by applicable intellectual-property laws. Unless expressly permitted by GameLens or applicable law, you may not: Copy the GameLens software or interface. Reproduce GameLens branding. Modify or distribute GameLens proprietary materials. Sell or commercially exploit GameLens proprietary content. Reverse engineer the Services except where such restriction is prohibited by applicable law. Use GameLens trademarks or branding in a manner that implies unauthorised association. These Terms do not transfer ownership of GameLens intellectual property to you.'
  },
  {
    title: 'Third-Party Services',
    content: 'GameLens may use third-party services, APIs, software development kits, cloud infrastructure, analytics services, authentication systems, video-processing services, AI services, notification services, or other third-party technologies. Third-party services may have their own terms, privacy policies, and conditions. GameLens may not control the operation, availability, or policies of third-party services. Your use of third-party services may therefore be subject to additional terms imposed by those providers.'
  },
  {
    title: 'Service Availability',
    content: 'GameLens aims to provide reliable Services but does not guarantee that the Services will always be: Available. Uninterrupted. Error-free. Completely secure. Free from delays. Free from technical failures. The Services may occasionally be unavailable due to: Maintenance. Updates. Technical problems. Network failures. Hosting or infrastructure problems. Third-party service failures. Security incidents. Circumstances beyond reasonable control. GameLens may modify, suspend, or discontinue features or Services where reasonably necessary.'
  },
  {
    title: 'Accuracy of Information',
    content: 'GameLens attempts to provide useful sports information and analytical results. However, automated systems, computer vision, AI processing, data feeds, cameras, network systems, and third-party services may produce inaccurate or incomplete results. Accordingly, GameLens does not guarantee that every score, statistic, event, analysis, highlight, player identification, or other sports information will always be accurate.'
  },
  {
    title: 'Prohibited Activities',
    content: 'You must not use GameLens to: Commit or facilitate unlawful activity. Attempt unauthorised access to systems or accounts. Circumvent security controls. Interfere with GameLens infrastructure. Distribute malware. Abuse automated systems. Attempt to extract protected or restricted information. Impersonate another person or organisation. Violate privacy or intellectual-property rights. Use the Services to harm GameLens, other users, venues, teams, players, or third parties. GameLens may take reasonable action where prohibited activity is detected.'
  },
  {
    title: 'Account Suspension or Termination',
    content: 'GameLens may suspend, restrict, or terminate access to an account where reasonably necessary because of: Violation of these Terms. Fraudulent activity. Abuse of the Services. Security concerns. Unauthorised access. Illegal activity. Requests from competent authorities. Other circumstances permitted by applicable law. Where appropriate, GameLens may provide notice before taking such action. Nothing in this section limits rights or obligations that cannot legally be excluded.'
  },
  {
    title: 'Account Deletion',
    content: 'You may request deletion of your GameLens account and associated personal information. To request account and data deletion, contact: Email: meetrathod@gamelens.live. Subject: Account and Data Deletion Request. Deletion requests will be processed in accordance with applicable law and GameLens\'s data-retention obligations. Certain information may need to be retained where required by law, necessary for legitimate security purposes, fraud prevention, dispute resolution, or otherwise permitted by applicable law. The GameLens Privacy Policy also provides information regarding account and data deletion.'
  },
  {
    title: 'Privacy',
    content: 'Your use of GameLens is also subject to the GameLens Privacy Policy. The Privacy Policy explains how GameLens may collect, use, store, process, and share information in connection with the Services. The Privacy Policy covers matters including account information, sports and match information, camera and video data, device information, usage information, location information, AI processing, data retention, data deletion, third-party services, and privacy rights. You should read the Privacy Policy together with these Terms.'
  },
  {
    title: 'Disclaimers',
    content: 'To the maximum extent permitted by applicable law, GameLens provides the Services on an "as available" basis. GameLens does not guarantee that: The Services will always be available. Sports information will always be accurate. AI-generated results will always be correct. Video analysis will always correctly identify players or events. Match statistics will always be complete. Highlights will always be generated successfully. Third-party services will always remain available. GameLens should not be relied upon as the sole basis for consequential decisions.'
  },
  {
    title: 'Limitation of Liability',
    content: 'To the maximum extent permitted by applicable law, GameLens shall not be responsible for indirect, incidental, special, consequential, or similar losses arising from the use of or inability to use the Services. This may include losses arising from: Service interruptions. Data inaccuracies. AI-generated errors. Incorrect sports statistics. Video-processing errors. Third-party service failures. Unauthorised access caused by circumstances outside GameLens\'s reasonable control. Loss of data or content. Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.'
  },
  {
    title: 'Changes to the Services',
    content: 'GameLens may update, modify, add, or remove features from the Services from time to time. Changes may be made to: Improve functionality. Improve security. Improve performance. Introduce new sports features. Correct technical issues. Comply with legal requirements. Respond to changes in technology. Where appropriate, significant changes may be communicated through the application, website, or other reasonable means.'
  },
  {
    title: 'Changes to These Terms',
    content: 'GameLens may update these Terms from time to time. When material changes are made, GameLens may provide an appropriate notice through the application, website, or other reasonable means. The updated Terms will include a revised "Last Updated" date. Your continued use of the Services after the updated Terms become effective may constitute acceptance of the updated Terms to the extent permitted by applicable law.'
  },
  {
    title: 'Governing Law',
    content: 'These Terms shall be interpreted in accordance with the applicable laws of India, subject to any mandatory rights and protections applicable to users based on their jurisdiction. The GameLens Privacy Policy similarly states that it is interpreted in accordance with applicable laws of India.'
  },
  {
    title: 'Severability',
    content: 'If any provision of these Terms is determined to be invalid, unlawful, or unenforceable, the remaining provisions shall continue to apply to the extent permitted by applicable law.'
  },
  {
    title: 'Entire Agreement',
    content: 'These Terms, together with the applicable GameLens Privacy Policy and any additional terms specifically presented for particular GameLens Services, constitute the applicable agreement governing your use of those Services, subject to applicable law.'
  },
  {
    title: 'Contact Us',
    content: 'If you have questions regarding these Terms or the GameLens Services, contact: GameLens. Email: meetrathod@gamelens.live. Website: https://www.gamelens.live. Location: Mumbai, India. The existing GameLens Privacy Policy identifies the same contact email and website.'
  },
  {
    title: 'Acceptance',
    content: 'By accessing or using GameLens, you acknowledge that you have read and understood these Terms of Service and agree to comply with them. If you do not agree with these Terms, you should discontinue use of the Services.'
  }
];

export default function TermsOfService() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gl-black font-body">
      {/* Header */}
      <div className="bg-gl-surface border-b border-white/6 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 md:px-12 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
          </button>
          <div className="flex items-center gap-2">
            <img src={gamlensLogo} alt="GameLens" className="h-7 w-auto object-contain" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="mb-12">
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-white tracking-tight mb-4">Terms of Service</h1>
          <p className="text-base font-body text-white/60">
            Last Updated: 24 August 2026
          </p>
          <p className="text-base font-body text-white/60 mt-2">
            Effective Date: 24 August 2026
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-gl-surface border border-white/6 rounded-2xl p-8">
              <h2 className="font-heading font-bold text-2xl text-white mb-4">{idx + 1}. {section.title}</h2>
              
              {section.subsections ? (
                <div className="space-y-6">
                  {section.subsections.map((subsection, sidx) => (
                    <div key={sidx}>
                      <h3 className="font-heading font-semibold text-lg text-white/90 mb-2">{subsection.title}</h3>
                      <p className="text-base font-body text-white/60 leading-relaxed whitespace-pre-wrap">{subsection.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-base font-body text-white/60 leading-relaxed whitespace-pre-wrap">{section.content}</p>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 bg-gradient-to-r from-gl-orange/5 to-gl-blue/5 border border-white/8 rounded-2xl p-8 text-center">
          <h3 className="font-heading font-bold text-xl text-white mb-2">Have Questions?</h3>
          <p className="text-base font-body text-white/60 mb-4">Contact us at meetrathod@gamelens.live for inquiries about our Terms of Service.</p>
          <a 
            href="mailto:meetrathod@gamelens.live"
            className="inline-block px-6 py-2 rounded-xl bg-gradient-brand text-white text-sm font-body font-semibold hover:opacity-90 transition-opacity"
          >
            Send Email
          </a>
        </div>
      </div>
    </div>
  );
}
