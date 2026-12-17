import { test } from 'node:test';
import assert from 'node:assert/strict';
import { longName, shortCite, splitLead } from '../src/lib/text.ts';

test('longName drops the repeated abbreviation', () => {
  assert.equal(longName({ title: 'HIPT (Hierarchical Image Pyramid Transformer)', short_name: 'HIPT' }), 'Hierarchical Image Pyramid Transformer');
  assert.equal(longName({ title: 'Attention-based deep MIL (ABMIL)', short_name: 'ABMIL' }), 'Attention-based deep MIL');
  assert.equal(longName({ title: 'UNI', short_name: 'UNI' }), undefined);
});

test('splitLead folds after the first sentence, not after abbreviations', () => {
  const rest = 'Results are in Table 3 of the supplement, broken down by site and by stain.';
  assert.deepEqual(splitLead(`Evaluated by Chen et al. (2024) on 5 folds. ${rest}`), { lead: 'Evaluated by Chen et al. (2024) on 5 folds.', rest });
  assert.deepEqual(splitLead('Linear probe, e.g. Fig. 2. Short tail.'), { lead: 'Linear probe, e.g. Fig. 2. Short tail.', rest: '' });
  assert.deepEqual(splitLead('One sentence only.'), { lead: 'One sentence only.', rest: '' });
});

test('shortCite keeps author and year', () => {
  assert.equal(shortCite('Chen et al. Towards a general-purpose foundation model for computational pathology. Nat Med (2024)'), 'Chen et al. 2024');
  assert.equal(shortCite('Filiot et al. Phikon-v2, a large and public feature extractor. arXiv 2409.09173v1'), 'Filiot et al. 2024');
  assert.equal(shortCite('Chen R. J. et al. Scaling Vision Transformers (arXiv 2206.02647 v1)'), 'Chen R. J. et al. 2022');
  assert.equal(shortCite('Ilse, Tomczak & Welling. Attention-based Deep Multiple Instance Learning. arXiv 1802.04712 (ICML 2018)'), 'Ilse, Tomczak & Welling 2018');
  assert.equal(shortCite('Kather J. N. Trained VGG19 model for multiclass histology image classification (Matlab). Zenodo, v0.1 (2018)'), 'Kather J. N. 2018');
  assert.equal(shortCite('Smith et al. A report without a date'), 'Smith et al.');
  assert.equal(shortCite('mahmoodlab/UNI (GitHub)'), 'mahmoodlab/UNI (GitHub)');
});
