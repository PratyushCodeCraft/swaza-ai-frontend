import React from 'react';
import './WhatWeDo.scss';
import { FaBrain, FaDna, FaChartBar } from 'react-icons/fa';
import bgImage from '../../assets/images/whatWeDoBg.png';

const WhatWeDo = () => {
  return (
    <section className="what-we-do">
      {/* Background Layer */}
      <div className="bg-image" />



      {/* Content Layer */}
      <h2>What <span>We Do</span></h2>

      <div className="card-wrapper">
        <div className="top-row">
          <div className="card">
            <FaDna className="icon" />
            <h3>Molecular Intelligence</h3>
            <p>
              Generative architectures map theoretical structures, propose candidates,
              and predict key properties before the first synthesis run.
            </p>
          </div>
          <div className="card">
            <FaBrain className="icon" />
            <h3>Recovery Intelligence</h3>
            <p>
              Personalized insights decode patterns, forecast healing trajectories,
              and optimize rehab and boost performance.
            </p>
          </div>
        </div>

        <div className="bottom-row">
          <div className="card">
            <FaChartBar className="icon" />
            <h3>Data Interpretability</h3>
            <p>
              Builtin explainable AI trace every prediction to contributions or features,
              meeting the rising demand for transparent AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
