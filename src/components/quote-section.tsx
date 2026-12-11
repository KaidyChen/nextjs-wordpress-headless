'use client';
import { useState } from 'react';

type Tab = 'pcb' | 'pcba';

export function QuoteSection() {
  const [tab, setTab] = useState<Tab>('pcb');

  return (
    <div className="quote-strip-wrap" id="quote">
      <div className="quote-strip">
        <div className="quote-tabs" role="tablist" aria-label="Quote type">
          <button
            type="button"
            role="tab"
            id="quote-tab-pcb"
            aria-selected={tab === 'pcb'}
            aria-controls="quote-panel-pcb"
            className={tab === 'pcb' ? 'is-active' : ''}
            onClick={() => setTab('pcb')}
          >
            PCB Quote
          </button>
          <button
            type="button"
            role="tab"
            id="quote-tab-pcba"
            aria-selected={tab === 'pcba'}
            aria-controls="quote-panel-pcba"
            className={tab === 'pcba' ? 'is-active' : ''}
            onClick={() => setTab('pcba')}
          >
            PCBA Quote
          </button>
        </div>

        <form
          className="quote-form"
          action="#quote"
          id="quote-panel-pcb"
          role="tabpanel"
          aria-labelledby="quote-tab-pcb"
          hidden={tab !== 'pcb'}
        >
          <label>
            PCB Type
            <select defaultValue="rigid">
              <option value="rigid">Rigid PCB</option>
              <option value="flexible">Flexible PCB</option>
              <option value="rigid-flex">Rigid-Flex PCB</option>
              <option value="hdi">HDI PCB</option>
              <option value="high-frequency">High-Frequency PCB</option>
            </select>
          </label>
          <label>
            Layers
            <select defaultValue="2">
              <option value="1">1 Layer</option>
              <option value="2">2 Layers</option>
              <option value="4">4 Layers</option>
              <option value="6">6 Layers</option>
              <option value="8">8+ Layers</option>
            </select>
          </label>
          <label>
            Quantity
            <input type="number" min="1" defaultValue="10" />
          </label>
          <label>
            Dimensions
            <input type="text" placeholder="100 x 100 mm" />
          </label>
          <label>
            Thickness
            <select defaultValue="1.6">
              <option value="0.8">0.8 mm</option>
              <option value="1.0">1.0 mm</option>
              <option value="1.2">1.2 mm</option>
              <option value="1.6">1.6 mm</option>
              <option value="2.0">2.0 mm</option>
            </select>
          </label>
          <label>
            Your Email
            <input type="email" placeholder="you@company.com" />
          </label>
          <button className="quote-submit" type="submit">
            Get a Quote
          </button>
        </form>

        <form
          className="quote-form"
          action="#quote"
          id="quote-panel-pcba"
          role="tabpanel"
          aria-labelledby="quote-tab-pcba"
          hidden={tab !== 'pcba'}
        >
          <label>
            Assembly Type
            <select defaultValue="smt">
              <option value="smt">SMT Assembly</option>
              <option value="through-hole">Through-Hole Assembly</option>
              <option value="mixed">Mixed Technology</option>
              <option value="turnkey">Turnkey Assembly</option>
              <option value="consigned">Consigned Assembly</option>
            </select>
          </label>
          <label>
            Quantity
            <input type="number" min="1" defaultValue="10" />
          </label>
          <label>
            PCB Type
            <select defaultValue="rigid">
              <option value="rigid">Rigid PCB</option>
              <option value="flexible">Flexible PCB</option>
              <option value="rigid-flex">Rigid-Flex PCB</option>
              <option value="hdi">HDI PCB</option>
              <option value="high-frequency">High-Frequency PCB</option>
            </select>
          </label>
          <label>
            SMT Pads
            <input type="number" min="0" placeholder="0" />
          </label>
          <label>
            Through-Holes
            <input type="number" min="0" placeholder="0" />
          </label>
          <label>
            Your Email
            <input type="email" placeholder="you@company.com" />
          </label>
          <button className="quote-submit" type="submit">
            Get a Quote
          </button>
        </form>
      </div>
    </div>
  );
}
