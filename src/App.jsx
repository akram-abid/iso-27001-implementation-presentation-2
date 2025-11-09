import React, { useState } from 'react'
import './App.css'

const ISMSRiskPresentation = () => {
  const [currentPhase, setCurrentPhase] = useState(7)
  const [currentStep, setCurrentStep] = useState(0)

  const riskCalculations = {
    ransomware: {
      assetValue: 2000000,
      exposureFactor: 0.6,
      annualOccurrence: 0.5,
      sle: 2000000 * 0.6,
      ale: (2000000 * 0.6) * 0.5
    },
    systemFailure: {
      assetValue: 1500000,
      exposureFactor: 0.8,
      annualOccurrence: 0.2,
      sle: 1500000 * 0.8,
      ale: (1500000 * 0.8) * 0.2
    },
    phishing: {
      assetValue: 500000,
      exposureFactor: 0.4,
      annualOccurrence: 2.0,
      sle: 500000 * 0.4,
      ale: (500000 * 0.4) * 2.0
    },
    unauthorizedAccess: {
      assetValue: 800000,
      exposureFactor: 0.5,
      annualOccurrence: 0.8,
      sle: 800000 * 0.5,
      ale: (800000 * 0.5) * 0.8
    },
    backupFailure: {
      assetValue: 600000,
      exposureFactor: 0.3,
      annualOccurrence: 0.4,
      sle: 600000 * 0.3,
      ale: (600000 * 0.3) * 0.4
    }
  }

  const phase7Steps = [
    {
      title: "Building Our Risk Management Foundation",
      content: "Before assessing risks, we established clear mathematical frameworks and decision criteria for quantifying security risks across the hospital.",
      type: "intro",
      visual: "📊"
    },
    {
      title: "Quantitative Risk Assessment Formula",
      content: "We implemented industry-standard financial risk calculations:",
      type: "formula",
      formula: {
        title: "ALE = SLE × ARO",
        components: [
          "SLE (Single Loss Expectancy) = Asset Value × Exposure Factor",
          "ARO (Annual Rate of Occurrence) = Incidents per year",
          "ALE (Annual Loss Expectancy) = Expected annual financial impact"
        ],
        example: "Example: Ransomware attack costing 1.2M DZD that happens every 2 years = 600,000 DZD ALE"
      }
    },
    {
      title: "Risk Impact Scoring Matrix",
      content: "We defined impact levels based on financial and operational consequences:",
      type: "impact-matrix",
      levels: [
        { level: "Very High", financial: "> 1,000,000 DZD", operational: "Hospital closure, patient safety" },
        { level: "High", financial: "500,000 - 1,000,000 DZD", operational: "Major service disruption" },
        { level: "Medium", financial: "100,000 - 500,000 DZD", operational: "Partial service impact" },
        { level: "Low", financial: "< 100,000 DZD", operational: "Minor operational issues" }
      ]
    },
    {
      title: "Likelihood Assessment Criteria",
      content: "Probability assessment based on historical data and industry benchmarks:",
      type: "likelihood",
      criteria: [
        { level: "Very High", probability: "> 90%", description: "Almost certain to occur annually" },
        { level: "High", probability: "70-90%", description: "Likely to occur within a year" },
        { level: "Medium", probability: "30-70%", description: "Possible occurrence within 2-3 years" },
        { level: "Low", probability: "< 30%", description: "Unlikely but possible in 5+ years" }
      ]
    },
    {
      title: "Risk Decision Matrix",
      content: "Combining impact and likelihood gives us clear, data-driven risk levels:",
      type: "matrix",
      matrix: [
        ["", "Low Impact", "Medium Impact", "High Impact", "Very High Impact"],
        ["Very High Likelihood", "MEDIUM", "HIGH", "VERY HIGH", "CRITICAL"],
        ["High Likelihood", "LOW", "MEDIUM", "HIGH", "VERY HIGH"],
        ["Medium Likelihood", "LOW", "LOW", "MEDIUM", "HIGH"],
        ["Low Likelihood", "LOW", "LOW", "LOW", "MEDIUM"]
      ]
    }
  ]

  const phase8Steps = [
    {
      title: "Comprehensive Risk Assessment Launch",
      content: "Applied our quantitative framework to analyze 347 hospital assets, calculating financial exposure for each identified risk.",
      type: "intro",
      visual: "🔍"
    },
    {
      title: "Risk Calculation Methodology",
      content: "Detailed financial analysis for our top 5 critical risks:",
      type: "calculations",
      risks: [
        {
          name: "Ransomware Attack",
          calculation: riskCalculations.ransomware,
          description: "Encryption of patient medical records and systems"
        },
        {
          name: "EMR System Failure", 
          calculation: riskCalculations.systemFailure,
          description: "Complete outage of electronic medical records system"
        },
        {
          name: "Phishing Data Breach",
          calculation: riskCalculations.phishing,
          description: "Staff credential compromise leading to data theft"
        },
        {
          name: "Unauthorized Access",
          calculation: riskCalculations.unauthorizedAccess, 
          description: "Illegal access to confidential patient information"
        },
        {
          name: "Backup System Failure",
          calculation: riskCalculations.backupFailure,
          description: "Inability to restore data after system failure"
        }
      ]
    },
    {
      title: "Financial Risk Exposure Analysis",
      content: "Total Annual Loss Expectancy across all identified risks:",
      type: "financial-summary",
      totalALE: Object.values(riskCalculations).reduce((sum, risk) => sum + risk.ale, 0),
      risks: Object.entries(riskCalculations).map(([key, data]) => ({
        name: key,
        ...data
      }))
    },
    {
      title: "Risk Prioritization Matrix",
      content: "Visual representation of risks by impact and likelihood:",
      type: "risk-matrix-visual",
      risks: [
        { name: "Ransomware", impact: 4, likelihood: 3, ale: riskCalculations.ransomware.ale },
        { name: "System Failure", impact: 4, likelihood: 2, ale: riskCalculations.systemFailure.ale },
        { name: "Phishing", impact: 3, likelihood: 4, ale: riskCalculations.phishing.ale },
        { name: "Unauthorized Access", impact: 3, likelihood: 3, ale: riskCalculations.unauthorizedAccess.ale },
        { name: "Backup Failure", impact: 2, likelihood: 2, ale: riskCalculations.backupFailure.ale }
      ]
    },
    {
      title: "Treatment Priority Recommendations",
      content: "Based on financial impact analysis, these risks require immediate attention:",
      type: "treatment-priority",
      priorities: [
        { risk: "Ransomware Protection", cost: 150000, benefit: riskCalculations.ransomware.ale, roi: (riskCalculations.ransomware.ale - 150000) / 150000 },
        { risk: "System Redundancy", cost: 200000, benefit: riskCalculations.systemFailure.ale, roi: (riskCalculations.systemFailure.ale - 200000) / 200000 },
        { risk: "Security Awareness", cost: 50000, benefit: riskCalculations.phishing.ale, roi: (riskCalculations.phishing.ale - 50000) / 50000 },
        { risk: "Access Controls", cost: 80000, benefit: riskCalculations.unauthorizedAccess.ale, roi: (riskCalculations.unauthorizedAccess.ale - 80000) / 80000 }
      ]
    }
  ]

  const currentSteps = currentPhase === 7 ? phase7Steps : phase8Steps
  const currentStepData = currentSteps[currentStep]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-DZ', {
      style: 'currency',
      currency: 'DZD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const renderStepContent = () => {
    switch (currentStepData.type) {
      case 'formula':
        return (
          <div className="formula-container">
            <div className="formula-card">
              <div className="formula-title">{currentStepData.formula.title}</div>
              <div className="formula-components">
                {currentStepData.formula.components.map((component, index) => (
                  <div key={index} className="formula-component">
                    {component}
                  </div>
                ))}
              </div>
              <div className="formula-example">
                {currentStepData.formula.example}
              </div>
            </div>
          </div>
        )

      case 'impact-matrix':
        return (
          <div className="impact-matrix">
            {currentStepData.levels.map((level, index) => (
              <div key={index} className={`impact-level impact-${level.level.toLowerCase().replace(' ', '-')}`}>
                <div className="impact-header">
                  <span className="impact-title">{level.level}</span>
                </div>
                <div className="impact-details">
                  <div className="financial-impact">Financial: {level.financial}</div>
                  <div className="operational-impact">Operational: {level.operational}</div>
                </div>
              </div>
            ))}
          </div>
        )

      case 'likelihood':
        return (
          <div className="likelihood-grid">
            {currentStepData.criteria.map((criteria, index) => (
              <div key={index} className="likelihood-card">
                <div className="likelihood-level">{criteria.level}</div>
                <div className="likelihood-probability">{criteria.probability}</div>
                <div className="likelihood-description">{criteria.description}</div>
              </div>
            ))}
          </div>
        )

      case 'matrix':
        return (
          <div className="matrix-container">
            <table className="risk-matrix">
              <tbody>
                {currentStepData.matrix.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td 
                        key={cellIndex} 
                        className={`
                          ${rowIndex === 0 || cellIndex === 0 ? 'header' : ''}
                          ${cell === 'CRITICAL' ? 'critical' : ''}
                          ${cell === 'VERY HIGH' ? 'very-high' : ''}
                          ${cell === 'HIGH' ? 'high' : ''}
                          ${cell === 'MEDIUM' ? 'medium' : ''}
                          ${cell === 'LOW' ? 'low' : ''}
                        `}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )

      case 'calculations':
        return (
          <div className="calculations-grid">
            {currentStepData.risks.map((risk, index) => (
              <div key={index} className="calculation-card">
                <div className="calculation-header">
                  <h3>{risk.name}</h3>
                  <span className="risk-ale">{formatCurrency(risk.calculation.ale)}</span>
                </div>
                <div className="calculation-description">{risk.description}</div>
                <div className="calculation-details">
                  <div className="calculation-row">
                    <span>Asset Value:</span>
                    <span>{formatCurrency(risk.calculation.assetValue)}</span>
                  </div>
                  <div className="calculation-row">
                    <span>Exposure Factor:</span>
                    <span>{(risk.calculation.exposureFactor * 100)}%</span>
                  </div>
                  <div className="calculation-row">
                    <span>SLE:</span>
                    <span>{formatCurrency(risk.calculation.sle)}</span>
                  </div>
                  <div className="calculation-row">
                    <span>Annual Occurrence:</span>
                    <span>{risk.calculation.annualOccurrence}</span>
                  </div>
                  <div className="calculation-row total">
                    <span>Annual Loss Expectancy:</span>
                    <span className="ale-total">{formatCurrency(risk.calculation.ale)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )

      case 'financial-summary':
        return (
          <div className="financial-summary">
            <div className="total-ale-card">
              <div className="total-ale-label">Total Annual Risk Exposure</div>
              <div className="total-ale-value">{formatCurrency(currentStepData.totalALE)}</div>
              <div className="total-ale-subtitle">Across all identified risks</div>
            </div>
            <div className="ale-breakdown">
              {currentStepData.risks.map((risk, index) => (
                <div key={index} className="ale-item">
                  <div className="ale-risk-name">{risk.name}</div>
                  <div className="ale-bar-container">
                    <div 
                      className="ale-bar" 
                      style={{ width: `${(risk.ale / currentStepData.totalALE) * 100}%` }}
                    />
                  </div>
                  <div className="ale-value">{formatCurrency(risk.ale)}</div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'risk-matrix-visual':
        return (
          <div className="risk-matrix-visual">
            <div className="matrix-grid">
              {[4, 3, 2, 1].map((impact) => (
                [4, 3, 2, 1].map((likelihood) => {
                  const risksInCell = currentStepData.risks.filter(
                    risk => risk.impact === impact && risk.likelihood === likelihood
                  )
                  return (
                    <div 
                      key={`${impact}-${likelihood}`}
                      className={`matrix-cell impact-${impact} likelihood-${likelihood}`}
                    >
                      {risksInCell.map(risk => (
                        <div key={risk.name} className="matrix-risk">
                          {risk.name}
                          <div className="matrix-risk-ale">{formatCurrency(risk.ale)}</div>
                        </div>
                      ))}
                    </div>
                  )
                })
              ))}
            </div>
            <div className="matrix-legend">
              <div className="legend-axis">
                <span>Impact →</span>
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
                <span>Very High</span>
              </div>
              <div className="legend-axis vertical">
                <span>Likelihood ↓</span>
                <span>Very High</span>
                <span>High</span>
                <span>Medium</span>
                <span>Low</span>
              </div>
            </div>
          </div>
        )

      case 'treatment-priority':
        return (
          <div className="treatment-priority">
            {currentStepData.priorities.map((priority, index) => (
              <div key={index} className="priority-card">
                <div className="priority-header">
                  <h3>{priority.risk}</h3>
                  <span className={`roi-badge ${priority.roi > 2 ? 'high-roi' : priority.roi > 1 ? 'medium-roi' : 'low-roi'}`}>
                    ROI: {(priority.roi * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="priority-details">
                  <div className="priority-row">
                    <span>Implementation Cost:</span>
                    <span>{formatCurrency(priority.cost)}</span>
                  </div>
                  <div className="priority-row">
                    <span>Risk Reduction Benefit:</span>
                    <span>{formatCurrency(priority.benefit)}</span>
                  </div>
                  <div className="priority-row">
                    <span>Net Benefit:</span>
                    <span className="net-benefit">{formatCurrency(priority.benefit - priority.cost)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )

      default:
        return (
          <div className="default-content">
            {currentStepData.visual && (
              <div className="step-visual">{currentStepData.visual}</div>
            )}
          </div>
        )
    }
  }

  const nextStep = () => {
    if (currentStep < currentSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else if (currentPhase === 7) {
      setCurrentPhase(8)
      setCurrentStep(0)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    } else if (currentPhase === 8) {
      setCurrentPhase(7)
      setCurrentStep(phase7Steps.length - 1)
    }
  }

  return (
    <div className="presentation-container">
      <header className="presentation-header">
        <div className="hospital-brand">
          <h1>🏥 El Hayat Private Hospital</h1>
          <p>ISO 27001 Risk Management Framework</p>
        </div>
        <div className="phase-indicator">
          <div className={`phase-tab ${currentPhase === 7 ? 'active' : ''}`}>
            Phase 7: Risk Framework
          </div>
          <div className={`phase-tab ${currentPhase === 8 ? 'active' : ''}`}>
            Phase 8: Risk Assessment
          </div>
        </div>
      </header>

      <main className="slide-content">
        <div className="slide-header">
          <div className="step-counter">
            Phase {currentPhase} • Step {currentStep + 1} of {currentSteps.length}
          </div>
          <h2>{currentStepData.title}</h2>
          <p>{currentStepData.content}</p>
        </div>

        <div className="step-content">
          {renderStepContent()}
        </div>
      </main>

      <footer className="presentation-footer">
        <button 
          onClick={prevStep} 
          disabled={currentPhase === 7 && currentStep === 0}
          className="nav-button prev"
        >
          ← Previous
        </button>
        
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ 
                width: `${((currentPhase - 7) * phase7Steps.length + currentStep + 1) / (phase7Steps.length + phase8Steps.length) * 100}%` 
              }} 
            />
          </div>
          <div className="progress-text">
            {Math.round(((currentPhase - 7) * phase7Steps.length + currentStep + 1) / (phase7Steps.length + phase8Steps.length) * 100)}% Complete
          </div>
        </div>

        <button onClick={nextStep} className="nav-button next">
          {currentPhase === 8 && currentStep === phase8Steps.length - 1 ? 'Complete' : 'Next →'}
        </button>
      </footer>
    </div>
  )
}

export default ISMSRiskPresentation