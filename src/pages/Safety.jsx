import useSEO from '../hooks/useSEO.js';
import Container from '../components/ui/Container.jsx';
import Disclaimer from '../components/common/Disclaimer.jsx';
import Reveal from '../components/common/Reveal.jsx';

const warnings = [
  'FOR ADULT USE ONLY. MUST BE 21 YEARS OF AGE OR OLDER TO PURCHASE OR CONSUME.',
  'KEEP OUT OF REACH OF CHILDREN AND PETS.',
  'UNDERAGE SALES ARE STRICTLY PROHIBITED.',
  'THIS PRODUCT CONTAINS MITRAGYNINE.',
  'MITRAGYNA SPECIOSA MAY BE ADDICTIVE AND HABIT-FORMING.',
  'THIS PRODUCT IS NOT INTENDED FOR DAILY USE.',
  'DO NOT CONSUME MORE THAN ONE SERVING WITHIN A 48-HOUR PERIOD.',
  'DO NOT COMBINE WITH ALCOHOL, OPIOIDS, SEDATIVES, OR OTHER SUBSTANCES THAT MAY CAUSE ADVERSE INTERACTIONS.',
  'DO NOT USE IF PREGNANT OR BREASTFEEDING.',
  'DO NOT DRIVE OR OPERATE HEAVY MACHINERY AFTER CONSUMPTION.',
  'CONSULT A QUALIFIED HEALTHCARE PROFESSIONAL BEFORE USE, ESPECIALLY IF YOU HAVE A MEDICAL CONDITION OR ARE TAKING MEDICATIONS.',
];

export default function Safety() {
  useSEO('Safety & Regulatory', 'Safety, product composition, legal, FDA, and age restrictions for VOLT NANO-MIT.');
  return (
    <Container className="py-16 lg:py-24">
      <h1 className="text-4xl sm:text-7xl font-extrabold leading-none">Safety &amp; regulatory</h1>

      <div className="mt-12 max-w-3xl">
        <Disclaimer link={false} />
        <Reveal className="border border-white/10 bg-card p-8">
          <h2 className="text-2xl font-bold text-volt">Safety Disclaimer</h2>
          <p className="mt-4 text-sm text-mute leading-relaxed">
            This product contains Mitragynine, a naturally occurring alkaloid found in Mitragyna speciosa (kratom).
            This product is intended exclusively for adults aged 21 years or older. Please read all warnings,
            usage restrictions, and safety information before consumption.
          </p>
        </Reveal>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Reveal className="border border-white/10 bg-card p-8">
          <h2 className="text-2xl font-bold text-volt">Product Composition</h2>
          <p className="mt-4 text-sm text-mute leading-relaxed">
            THIS PRODUCT DOES NOT CONTAIN 7-HYDROXYMITRAGYNINE (7-OH), PSEUDOINDOXYL (PSEUDO), OR MGM.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="border border-white/10 bg-card p-8">
          <h2 className="text-2xl font-bold text-volt">Age &amp; Legal Restrictions</h2>
          <p className="mt-4 text-sm text-mute leading-relaxed">
            Purchasers must be at least 21 years of age. Customers are responsible for complying with applicable
            federal, state, and local laws regarding the purchase, possession, and use of this product.
          </p>
        </Reveal>
      </div>

      <Reveal className="mt-8 border border-white/10 bg-card p-8">
        <h2 className="text-2xl font-bold text-volt">Important Warnings</h2>
        <ul className="mt-5 space-y-3 text-sm text-mute leading-relaxed">
          {warnings.map((warning) => (
            <li key={warning} className="flex gap-3">
              <span className="text-volt" aria-hidden="true">•</span>
              <span>{warning}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Reveal className="border border-white/10 bg-card p-8">
          <h2 className="text-2xl font-bold text-volt">Legal &amp; Liability Disclaimer</h2>
          <p className="mt-4 text-sm text-mute leading-relaxed">
            By purchasing or using this product, you acknowledge that its consumption may involve health complications
            including adverse reactions. The consumer assumes responsibility for the proper use, handling, and storage
            of this product. To the fullest extent permitted by applicable law, the manufacturer, distributor, and reseller
            disclaim liability arising from misuse, unauthorized use, or failure to follow the product's warnings and instructions.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="border border-white/10 bg-card p-8">
          <h2 className="text-2xl font-bold text-volt">FDA Disclaimer</h2>
          <p className="mt-4 text-sm text-mute leading-relaxed">
            This product has not been approved by the U.S. Food and Drug Administration (FDA) for therapeutic use.
            The statements regarding this product have not been evaluated by the FDA. This product is not intended
            to diagnose, treat, cure, or prevent any disease.
          </p>
        </Reveal>
      </div>
    </Container>
  );
}
