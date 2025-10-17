import { useState } from 'react';

export function useAnalyzeContract() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const analyzeContract = async (file) => {
    setIsAnalyzing(true);
    setError(null);

    try {
      // Simulate file processing delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Mock analysis - in a real app, this would call your AI service
      const mockAnalysis = {
        contractId: Date.now().toString(),
        fileName: file.name,
        fileSize: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        uploadDate: new Date().toISOString(),
        analysis: {
          overallRiskScore: Math.floor(Math.random() * 40) + 30, // 30-70 for demo
          summary: "This contract contains several clauses that require attention. While most terms appear standard, there are some areas of concern regarding liability limitations and termination conditions that could pose risks to your organization.",
          keyFindings: [
            "Unlimited liability clause in section 5.2",
            "Automatic renewal terms favor the counterparty",
            "Intellectual property assignment is overly broad",
            "Termination notice period is shorter than industry standard"
          ],
          quickActions: [
            "Negotiate liability cap in section 5.2",
            "Add mutual termination clause",
            "Clarify IP ownership boundaries",
            "Request standard 30-day notice period"
          ],
          recommendations: [
            "Add force majeure clause",
            "Include data protection provisions",
            "Clarify dispute resolution process"
          ],
          redFlags: [
            {
              title: "Unlimited Liability Exposure",
              description: "The contract contains language that could expose your organization to unlimited financial liability.",
              clause: "The Company shall be liable for all damages, costs, and expenses arising from or related to this agreement without limitation.",
              riskLevel: "high",
              category: "Financial Risk",
              recommendation: "Negotiate a liability cap that limits exposure to a specific dollar amount or percentage of contract value."
            },
            {
              title: "Automatic Renewal Terms",
              description: "The contract automatically renews with unfavorable terms and short notice requirements.",
              clause: "This agreement shall automatically renew for successive one-year terms unless either party provides written notice at least 15 days prior to expiration.",
              riskLevel: "medium",
              category: "Contractual Risk",
              recommendation: "Extend notice period to 60-90 days and add option for either party to modify terms upon renewal."
            },
            {
              title: "Broad IP Assignment",
              description: "Intellectual property assignment language is overly broad and could affect existing IP.",
              clause: "All intellectual property created in connection with this agreement shall be exclusively owned by Client.",
              riskLevel: "high",
              category: "IP Risk",
              recommendation: "Limit IP assignment to work product specifically created for this project and exclude pre-existing IP."
            }
          ],
          comparativeInsights: [
            {
              title: "Liability Cap Analysis",
              deviation: "unfavorable",
              analysis: "Your contract lacks a liability cap, while 85% of similar agreements include limitations ranging from 1x to 3x annual contract value.",
              yourClause: "The Company shall be liable for all damages without limitation.",
              standardClause: "In no event shall either party's liability exceed an amount equal to the fees paid under this Agreement in the twelve months preceding the claim.",
              recommendation: "Add a mutual liability cap set at 12 months of fees or $100,000, whichever is greater."
            },
            {
              title: "Termination Notice Period",
              deviation: "unfavorable",
              analysis: "Your 15-day notice period is significantly shorter than the industry standard of 30-60 days.",
              yourClause: "Either party may terminate with 15 days written notice.",
              standardClause: "Either party may terminate this agreement with sixty (60) days prior written notice.",
              recommendation: "Negotiate for a 30-60 day notice period to allow adequate transition time."
            }
          ],
          simplifiedJargon: [
            {
              originalTerm: "Force majeure events shall excuse performance hereunder",
              plainExplanation: "If extraordinary events beyond either party's control (like natural disasters, wars, or government actions) occur, both parties are excused from fulfilling their contract obligations during that time.",
              implications: "This protects both parties from being sued for not meeting their obligations when impossible circumstances prevent them from doing so."
            },
            {
              originalTerm: "Indemnification obligations shall survive termination",
              plainExplanation: "Even after the contract ends, each party must still protect the other from certain legal claims and pay for related costs.",
              implications: "You could still be responsible for legal costs and damages related to this contract even years after it ends."
            },
            {
              originalTerm: "Time is of the essence in performance of all obligations",
              plainExplanation: "All deadlines in this contract are strict and final. Missing any deadline is considered a serious breach of contract.",
              implications: "Being even one day late on any obligation could be grounds for the other party to terminate the contract or sue for damages."
            }
          ]
        }
      };

      return mockAnalysis;
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
      throw err;
    } finally {
      setIsAnalyzing(false);
    }
  };

  return {
    analyzeContract,
    isAnalyzing,
    error
  };
}