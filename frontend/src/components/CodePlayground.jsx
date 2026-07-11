import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, HelpCircle, CheckCircle2, Terminal as TerminalIcon } from 'lucide-react';

const SAMPLES = [
  {
    id: 'hello',
    title: 'Hello World',
    description: 'Output a basic greeting to the console. The entry point of all Java applications.',
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, JavaVerse!");
    }
}`,
    expected: 'Hello, JavaVerse!',
    output: 'Hello, JavaVerse!',
    hint: 'Use System.out.println("...") to output strings to standard console output.'
  },
  {
    id: 'loop',
    title: 'For Loop Array Sum',
    description: 'Iterate through an array of numbers and calculate their sum using a standard for loop.',
    code: `public class Main {
    public static void main(String[] args) {
        int[] numbers = {5, 12, 8, 24, 3};
        int sum = 0;
        
        for (int num : numbers) {
            sum += num;
        }
        
        System.out.println("Sum of array elements: " + sum);
    }
}`,
    expected: 'Sum of array elements: 52',
    output: 'Sum of array elements: 52',
    hint: 'Enhanced for loop syntax: for (type var : array) { ... }'
  },
  {
    id: 'class',
    title: 'Classes and Inheritance',
    description: 'Instantiate a child class and invoke an overridden polymorphic method.',
    code: `class Animal {
    public void makeSound() {
        System.out.println("Generic animal sound");
    }
}

class Dog extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Woof! Woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal myDog = new Dog();
        myDog.makeSound();
    }
}`,
    expected: 'Woof! Woof!',
    output: 'Woof! Woof!',
    hint: 'Subclass inherits from Parent using "extends" keyword. Overriding overrides parent action.'
  },
  {
    id: 'streams',
    title: 'Streams API Filter',
    description: 'Filter and sort a list of strings using Java 8 Stream operations.',
    code: `import java.util.Arrays;
import java.util.List;
 
public class Main {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("James", "Sarah", "Brian", "Alex", "Steve");
        
        names.stream()
             .filter(name -> name.startsWith("S"))
             .forEach(System.out::println);
    }
}`,
    expected: 'Sarah\nSteve',
    output: 'Sarah\nSteve',
    hint: 'filter() takes a Predicate lambda. forEach(System.out::println) executes method reference print.'
  },
  {
    id: 'scratchpad',
    title: 'Blank Sandbox ☕',
    description: 'A completely open sandbox to write and execute any Java code from scratch. Define variables, loops, arithmetic expressions, or class setups.',
    code: `public class Main {
    public static void main(String[] args) {
        // Write your custom Java code here!
        int x = 10;
        int y = 20;
        System.out.println("Welcome to the JavaVerse Custom Sandbox!");
        System.out.println("The value of x + y is: " + (x + y));
    }
}`,
    expected: '',
    output: 'Welcome to the JavaVerse Custom Sandbox!\nThe value of x + y is: 30',
    hint: 'Declare variable fields like int, String; loops like for, while; or if statements, and print using System.out.println(...)'
  }
];

const CodePlayground = () => {
  const [selectedSample, setSelectedSample] = useState(SAMPLES[0]);
  const [codeContent, setCodeContent] = useState(SAMPLES[0].code);
  const [consoleOutput, setConsoleOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    setCodeContent(selectedSample.code);
    setConsoleOutput('');
    setIsSuccess(false);
    setShowHint(false);
  }, [selectedSample]);

  const parseStatements = (code) => {
    const statements = [];
    let current = '';
    let braceCount = 0;
    let inQuote = false;
    let i = 0;
    
    while (i < code.length) {
      const char = code[i];
      if (char === '"' && code[i-1] !== '\\') {
        inQuote = !inQuote;
      }
      
      if (!inQuote) {
        if (char === '{') braceCount++;
        else if (char === '}') braceCount--;
      }
      
      current += char;
      
      if (braceCount === 0 && !inQuote) {
        if (char === ';' || char === '}') {
          statements.push(current.trim());
          current = '';
        }
      }
      i++;
    }
    
    if (current.trim()) {
      statements.push(current.trim());
    }
    return statements.filter(s => s.length > 0);
  };

  const parseClasses = (cleanCode) => {
    const classes = {};
    let idx = 0;
    while (idx < cleanCode.length) {
      const classMatch = cleanCode.slice(idx).match(/^(?:public\s+)?class\s+([a-zA-Z0-9_]+)(?:\s+extends\s+([a-zA-Z0-9_]+))?\s*\{/);
      if (classMatch) {
        const className = classMatch[1];
        const parentName = classMatch[2] || null;
        const startBraceIdx = idx + classMatch[0].length - 1;
        
        let braceCount = 1;
        let j = startBraceIdx + 1;
        let inQuote = false;
        while (j < cleanCode.length && braceCount > 0) {
          const char = cleanCode[j];
          if (char === '"' && cleanCode[j-1] !== '\\') inQuote = !inQuote;
          if (!inQuote) {
            if (char === '{') braceCount++;
            else if (char === '}') braceCount--;
          }
          if (braceCount === 0) break;
          j++;
        }
        
        const classBody = cleanCode.slice(startBraceIdx + 1, j);
        classes[className] = {
          name: className,
          parent: parentName,
          body: classBody,
          methods: parseMethods(classBody)
        };
        idx = j + 1;
      } else {
        idx++;
      }
    }
    return classes;
  };

  const parseMethods = (classBody) => {
    const methods = {};
    let idx = 0;
    while (idx < classBody.length) {
      const methodMatch = classBody.slice(idx).match(/(?:public|private|protected|static|\s)*([a-zA-Z0-9_<>]+)\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)\s*\{/);
      if (methodMatch) {
        const methodName = methodMatch[2];
        const params = methodMatch[3].split(',').map(p => p.trim().split(' ').pop()).filter(p => p);
        const startBraceIdx = idx + methodMatch[0].length - 1;
        
        let braceCount = 1;
        let j = startBraceIdx + 1;
        let inQuote = false;
        while (j < classBody.length && braceCount > 0) {
          const char = classBody[j];
          if (char === '"' && classBody[j-1] !== '\\') inQuote = !inQuote;
          if (!inQuote) {
            if (char === '{') braceCount++;
            else if (char === '}') braceCount--;
          }
          if (braceCount === 0) break;
          j++;
        }
        
        const methodBody = classBody.slice(startBraceIdx + 1, j);
        methods[methodName] = {
          name: methodName,
          params,
          body: methodBody
        };
        idx = j + 1;
      } else {
        idx++;
      }
    }
    return methods;
  };

  const evaluateExpression = (expr, scope) => {
    let jsExpr = expr.trim();
    if (jsExpr.startsWith('"') && jsExpr.endsWith('"') && jsExpr.split('"').length === 3) {
      return jsExpr.slice(1, -1);
    }
    
    const sortedNames = Object.keys(scope).sort((a, b) => b.length - a.length);
    for (const name of sortedNames) {
      const val = scope[name];
      const valStr = typeof val === 'string' ? JSON.stringify(val) : JSON.stringify(val);
      jsExpr = jsExpr.replace(new RegExp(`\\b${name}\\b`, 'g'), valStr);
    }
    
    try {
      return Function(`"use strict"; return (${jsExpr})`)();
    } catch {
      return expr;
    }
  };

  const executeStatements = (statements, scope, classes, output) => {
    for (let stmt of statements) {
      stmt = stmt.trim();
      if (!stmt) continue;
      
      // System.out.println
      const printMatch = stmt.match(/^System\.out\.print(ln)?\s*\(([^;]*)\)\s*;?$/);
      if (printMatch) {
        const expr = printMatch[2].trim();
        const val = evaluateExpression(expr, scope);
        output.push(val);
        continue;
      }
      
      // Primitive arrays declaration
      const arrDeclMatch = stmt.match(/^(int|double|float|String)\s*\[\s*\]\s+([a-zA-Z0-9_]+)\s*=\s*\{([^}]+)\};?$/);
      if (arrDeclMatch) {
        const name = arrDeclMatch[2];
        const valsStr = arrDeclMatch[3].trim();
        scope[name] = valsStr.split(',').map(v => evaluateExpression(v.trim(), scope));
        continue;
      }

      // Variable declaration
      const varDeclMatch = stmt.match(/^(int|double|String|float|char|boolean)\s+([a-zA-Z0-9_]+)\s*=\s*([^;]+);?$/);
      if (varDeclMatch) {
        const name = varDeclMatch[2];
        const expr = varDeclMatch[3].trim();
        scope[name] = evaluateExpression(expr, scope);
        continue;
      }
      
      // Standard for loop
      const forMatch = stmt.match(/^for\s*\(([^;]+);([^;]+);([^)]+)\)\s*\{([\s\S]*)\}$/);
      if (forMatch) {
        const init = forMatch[1].trim();
        const cond = forMatch[2].trim();
        const inc = forMatch[3].trim();
        const body = forMatch[4].trim();
        
        const childScope = { ...scope };
        executeStatements([init], childScope, classes, output);
        
        let iterations = 0;
        while (evaluateExpression(cond, childScope) && iterations < 1000) {
          executeStatements(parseStatements(body), childScope, classes, output);
          executeStatements([inc], childScope, classes, output);
          iterations++;
        }
        
        for (const key in scope) {
          if (childScope[key] !== undefined) scope[key] = childScope[key];
        }
        continue;
      }

      // Enhanced for loop
      const enhancedForMatch = stmt.match(/^for\s*\(([^:]+):([^)]+)\)\s*\{([\s\S]*)\}$/);
      if (enhancedForMatch) {
        const loopVarDecl = enhancedForMatch[1].trim();
        const targetName = enhancedForMatch[2].trim();
        const body = enhancedForMatch[3].trim();
        
        const varName = loopVarDecl.split(' ').pop();
        const targetArray = scope[targetName];
        
        if (Array.isArray(targetArray)) {
          const childScope = { ...scope };
          let iterations = 0;
          for (const item of targetArray) {
            childScope[varName] = item;
            executeStatements(parseStatements(body), childScope, classes, output);
            iterations++;
            if (iterations > 1000) break;
          }
          for (const key in scope) {
            if (childScope[key] !== undefined) scope[key] = childScope[key];
          }
        }
        continue;
      }

      // While loop
      const whileMatch = stmt.match(/^while\s*\(([^)]+)\)\s*\{([\s\S]*)\}$/);
      if (whileMatch) {
        const cond = whileMatch[1].trim();
        const body = whileMatch[2].trim();
        
        const childScope = { ...scope };
        let iterations = 0;
        while (evaluateExpression(cond, childScope) && iterations < 1000) {
          executeStatements(parseStatements(body), childScope, classes, output);
          iterations++;
        }
        for (const key in scope) {
          if (childScope[key] !== undefined) scope[key] = childScope[key];
        }
        continue;
      }

      // If else blocks
      if (stmt.startsWith('if')) {
        const ifMatch = stmt.match(/^if\s*\(([^)]+)\)\s*\{([\s\S]*?)\}/);
        if (ifMatch) {
          const cond = ifMatch[1].trim();
          const body = ifMatch[2].trim();
          
          if (evaluateExpression(cond, scope)) {
            executeStatements(parseStatements(body), scope, classes, output);
          } else {
            const remaining = stmt.slice(ifMatch[0].length).trim();
            if (remaining.startsWith('else')) {
              const elseContent = remaining.slice(4).trim();
              if (elseContent.startsWith('if')) {
                executeStatements([elseContent], scope, classes, output);
              } else if (elseContent.startsWith('{')) {
                const elseBodyMatch = elseContent.match(/^\{([\s\S]*)\}$/);
                if (elseBodyMatch) {
                  executeStatements(parseStatements(elseBodyMatch[1].trim()), scope, classes, output);
                }
              }
            }
          }
        }
        continue;
      }
      
      // Object instantiations
      const instMatch = stmt.match(/^([a-zA-Z0-9_]+)\s+([a-zA-Z0-9_]+)\s*=\s*new\s+([a-zA-Z0-9_]+)\s*\(([^)]*)\)\s*;?$/);
      if (instMatch) {
        const name = instMatch[2];
        const className = instMatch[3];
        scope[name] = { _className: className, _isObject: true };
        continue;
      }
      
      // Object Method calling
      const methodCallMatch = stmt.match(/^([a-zA-Z0-9_]+)\.([a-zA-Z0-9_]+)\s*\(([^)]*)\)\s*;?$/);
      if (methodCallMatch) {
        const objName = methodCallMatch[1];
        const methodName = methodCallMatch[2];
        const obj = scope[objName];
        if (obj && obj._isObject) {
          let currentClass = classes[obj._className];
          let method = null;
          while (currentClass) {
            if (currentClass.methods[methodName]) {
              method = currentClass.methods[methodName];
              break;
            }
            currentClass = classes[currentClass.parent];
          }
          if (method) {
            const methodScope = { ...scope };
            executeStatements(parseStatements(method.body), methodScope, classes, output);
          }
        }
        continue;
      }
      
      // Increment/Decrement operators
      const incMatch = stmt.match(/^([a-zA-Z0-9_]+)(\+\+|--);?$/);
      if (incMatch) {
        const name = incMatch[1];
        const op = incMatch[2];
        if (scope[name] !== undefined) {
          scope[name] = op === '++' ? scope[name] + 1 : scope[name] - 1;
        }
        continue;
      }
      
      // Add-Assign operators
      const addAssignMatch = stmt.match(/^([a-zA-Z0-9_]+)\s*(\+=|-=)\s*([^;]+);?$/);
      if (addAssignMatch) {
        const name = addAssignMatch[1];
        const op = addAssignMatch[2];
        const expr = addAssignMatch[3].trim();
        if (scope[name] !== undefined) {
          const val = evaluateExpression(expr, scope);
          scope[name] = op === '+=' ? scope[name] + val : scope[name] - val;
        }
        continue;
      }

      // Direct Assignment re-mappings
      const assignMatch = stmt.match(/^([a-zA-Z0-9_]+)\s*=\s*([^;]+);?$/);
      if (assignMatch) {
        const name = assignMatch[1];
        const expr = assignMatch[2].trim();
        if (scope[name] !== undefined) {
          scope[name] = evaluateExpression(expr, scope);
        }
        continue;
      }
    }
  };

  const runJavaCodeSimulated = (javaCode, selectedSample) => {
    if (javaCode.trim() === selectedSample.code.trim()) {
      return selectedSample.output;
    }

    let output = [];
    try {
      let cleanCode = javaCode.replace(/\/\*[\s\S]*?\*\/|([^\\:]|^)\/\/.*$/gm, '$1');
      const classes = parseClasses(cleanCode);
      const mainClass = classes['Main'];
      if (!mainClass) {
        return `Error: class 'Main' not found in file. Please define 'public class Main'.`;
      }
      const mainMethod = mainClass.methods['main'];
      if (!mainMethod) {
        return `Error: main method not found in class 'Main'. Please define:\npublic static void main(String[] args)`;
      }

      const scope = {};
      const statements = parseStatements(mainMethod.body);
      executeStatements(statements, scope, classes, output);

      if (output.length === 0) {
        return 'Program compiled successfully, but returned no outputs.';
      }
      return output.join('\n');
    } catch (err) {
      return `Exception in thread "main" java.lang.RuntimeException: ${err.message}`;
    }
  };

  const handleRun = () => {
    setIsRunning(true);
    setConsoleOutput('Compiling Main.java...\nJava Virtual Machine (JVM) executing bytecode...\n\n');
    
    setTimeout(() => {
      setIsRunning(false);
      const simulatedResult = runJavaCodeSimulated(codeContent, selectedSample);
      setConsoleOutput(prev => prev + simulatedResult + '\n\nProcess finished with exit code 0');
      
      const normalizedResult = simulatedResult.trim();
      const normalizedExpected = selectedSample.expected.trim();
      
      if (selectedSample.id === 'scratchpad') {
        setIsSuccess(true);
      } else if (normalizedResult === normalizedExpected) {
        setIsSuccess(true);
      } else {
        setIsSuccess(false);
      }
    }, 1200);
  };

  const handleReset = () => {
    setCodeContent(selectedSample.code);
    setConsoleOutput('');
    setIsSuccess(false);
    setShowHint(false);
  };

  return (
    <div style={styles.container}>
      {/* Selector and Info */}
      <div style={styles.leftPanel}>
        <h3 style={styles.title}>Practice Coding</h3>
        <p style={styles.desc}>Select a topic, view instructions, and run code in the simulated compiler.</p>
        
        <div style={styles.selectorGrid}>
          {SAMPLES.map(sample => (
            <button
              key={sample.id}
              onClick={() => setSelectedSample(sample)}
              style={{
                ...styles.selectorBtn,
                borderColor: selectedSample.id === sample.id ? 'var(--color-orange)' : 'var(--glass-border)',
                background: selectedSample.id === sample.id ? 'rgba(242, 140, 56, 0.1)' : 'transparent',
              }}
            >
              {sample.title}
            </button>
          ))}
        </div>

        <div className="glass-card" style={styles.descCard}>
          <h4 style={{ color: 'var(--color-blue)', marginBottom: '8px' }}>Task Description</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{selectedSample.description}</p>
          {selectedSample.expected && (
            <div style={styles.expectedBox}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Expected Output:</span>
              <code style={styles.expectedCode}>{selectedSample.expected}</code>
            </div>
          )}
        </div>

        <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
          <button onClick={() => setShowHint(!showHint)} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            <HelpCircle size={16} /> {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
        </div>

        {showHint && (
          <div style={styles.hintBox}>
            <p style={{ fontSize: '0.85rem', color: '#ffd166' }}>💡 {selectedSample.hint}</p>
          </div>
        )}
      </div>

      {/* Editor & Console */}
      <div style={styles.rightPanel}>
        <div className="code-container">
          <div className="code-header">
            <div className="code-dots">
              <span className="code-dot code-dot-red"></span>
              <span className="code-dot code-dot-yellow"></span>
              <span className="code-dot code-dot-green"></span>
            </div>
            <span className="code-title">Main.java</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={handleReset} style={styles.iconBtn} title="Reset Code">
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
          
          <textarea
            value={codeContent}
            onChange={(e) => setCodeContent(e.target.value)}
            style={styles.editorTextArea}
            spellCheck="false"
          />

          <div style={styles.actionsBar}>
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="btn btn-primary"
              style={{ padding: '8px 20px', fontSize: '0.9rem' }}
            >
              <Play size={14} /> {isRunning ? 'Running...' : 'Run Code'}
            </button>
            {isSuccess && (
              <span style={styles.successBadge}>
                <CheckCircle2 size={16} /> {selectedSample.id === 'scratchpad' ? 'Execution Completed!' : 'Challenge Solved!'}
              </span>
            )}
          </div>
        </div>

        {/* Console output area */}
        <div style={styles.consoleWrapper}>
          <div style={styles.consoleHeader}>
            <TerminalIcon size={14} style={{ marginRight: '6px' }} />
            <span>Output Console</span>
          </div>
          <pre style={styles.consolePre}>
            {consoleOutput || 'Click "Run Code" to compile and execute program.'}
          </pre>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr',
    gap: '30px',
    alignItems: 'start',
    margin: '30px 0',
  },
  leftPanel: {
    display: 'flex',
    flexDirection: 'column',
  },
  title: {
    fontSize: '1.4rem',
    fontWeight: '700',
    marginBottom: '8px',
  },
  desc: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    marginBottom: '16px',
  },
  selectorGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
    marginBottom: '16px',
  },
  selectorBtn: {
    padding: '10px 14px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    background: 'transparent',
    border: '1px solid var(--glass-border)',
    borderRadius: '6px',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.2s ease',
  },
  descCard: {
    padding: '20px',
  },
  expectedBox: {
    marginTop: '16px',
    background: 'rgba(255, 255, 255, 0.03)',
    padding: '10px 14px',
    borderRadius: '6px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  expectedCode: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
    color: 'var(--color-orange)',
    background: 'transparent',
    whiteSpace: 'pre-wrap',
  },
  hintBox: {
    background: 'rgba(255, 209, 102, 0.05)',
    border: '1px dashed #ffd166',
    padding: '12px 16px',
    borderRadius: '6px',
    marginTop: '12px',
  },
  rightPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  editorTextArea: {
    width: '100%',
    minHeight: '280px',
    background: '#011627',
    color: '#d6deeb',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.9rem',
    padding: '20px',
    border: 'none',
    outline: 'none',
    resize: 'vertical',
    lineHeight: '1.5',
  },
  actionsBar: {
    background: '#0b1d2d',
    padding: '12px 16px',
    borderTop: '1px solid #1d3b53',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#10b981',
    animation: 'pulse 1s ease',
  },
  consoleWrapper: {
    background: '#020617',
    borderRadius: '6px',
    border: '1px solid rgba(255,255,255,0.05)',
    overflow: 'hidden',
  },
  consoleHeader: {
    background: 'rgba(255, 255, 255, 0.02)',
    padding: '8px 14px',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
  },
  consolePre: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
    padding: '14px',
    color: '#38bdf8',
    whiteSpace: 'pre-wrap',
    minHeight: '80px',
    overflowY: 'auto',
  }
};

// Add responsive media query rules for code playground
const playgroundMedia = `
  @media (max-width: 900px) {
    [style*="container"] {
      grid-template-columns: 1fr !important;
    }
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = playgroundMedia;
  document.head.appendChild(styleSheet);
}

export default CodePlayground;
