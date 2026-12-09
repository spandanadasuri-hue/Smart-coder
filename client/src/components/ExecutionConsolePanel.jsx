import React from 'react';
import { Terminal, Play, AlertCircle, CheckCircle2, Clock, Code2 } from 'lucide-react';

export default function ExecutionConsolePanel({
  originalOutput,
  translatedOutput,
  language,
  targetLang,
  isExecutingOriginal,
  isExecutingTranslated,
  onRunOriginal,
  onRunTranslated
}) {
  return (
    <div className="glass-card p-4 mb-4 border-info border-opacity-30">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center pb-3 mb-3 border-bottom border-secondary border-opacity-25 gap-3">
        <div>
          <h4 className="fw-bold text-white mb-1 d-flex align-items-center gap-2">
            <Terminal className="text-info" size={22} /> Real-Time Program Execution & Output Console
          </h4>
          <p className="text-muted small mb-0">
            Executes actual code securely via backend runtime environment. No fake outputs.
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <button
            className="btn btn-success btn-sm rounded-pill px-3 py-2 d-flex align-items-center gap-1 fw-bold"
            onClick={onRunOriginal}
            disabled={isExecutingOriginal}
          >
            <Play size={14} fill="currentColor" /> {isExecutingOriginal ? 'Executing Original...' : `Run Code (${language.toUpperCase()})`}
          </button>

          {onRunTranslated && (
            <button
              className="btn btn-warning btn-sm rounded-pill px-3 py-2 text-dark d-flex align-items-center gap-1 fw-bold"
              onClick={onRunTranslated}
              disabled={isExecutingTranslated}
            >
              <Play size={14} fill="currentColor" /> {isExecutingTranslated ? 'Executing Translated...' : `Run Translated (${targetLang ? targetLang.toUpperCase() : 'TRANSLATED'})`}
            </button>
          )}
        </div>
      </div>

      <div className="row g-3">
        {/* ORIGINAL CODE OUTPUT */}
        <div className={translatedOutput || onRunTranslated ? 'col-lg-6' : 'col-12'}>
          <div className="bg-dark rounded-3 border border-secondary border-opacity-50 overflow-hidden">
            <div className="bg-black bg-opacity-60 px-3 py-2 d-flex justify-content-between align-items-center border-bottom border-secondary border-opacity-25">
              <span className="font-mono small text-info fw-bold d-flex align-items-center gap-2">
                <Code2 size={16} /> Original Execution Output ({language.toUpperCase()})
              </span>

              {originalOutput && (
                <div className="d-flex align-items-center gap-2">
                  <span className={`badge ${originalOutput.success ? 'bg-success bg-opacity-25 text-success border border-success border-opacity-50' : 'bg-danger bg-opacity-25 text-danger border border-danger border-opacity-50'} d-flex align-items-center gap-1`}>
                    {originalOutput.success ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                    {originalOutput.success ? 'Exit Code 0' : `Exit Code ${originalOutput.exitCode ?? 1}`}
                  </span>
                  <span className="badge bg-secondary bg-opacity-30 text-muted font-mono d-flex align-items-center gap-1">
                    <Clock size={12} /> {originalOutput.executionTimeMs}ms
                  </span>
                </div>
              )}
            </div>

            <div className="p-3 font-mono small" style={{ minHeight: '180px', maxHeight: '350px', overflowY: 'auto', background: '#090d16' }}>
              {isExecutingOriginal ? (
                <div className="text-info d-flex align-items-center gap-2 py-4 justify-content-center">
                  <div className="spinner-border spinner-border-sm" role="status"></div>
                  <span>Running {language} code via backend execution engine...</span>
                </div>
              ) : originalOutput ? (
                <>
                  {/* STDOUT */}
                  {originalOutput.stdout && (
                    <div className="mb-2">
                      <span className="text-success fw-bold d-block mb-1">[STDOUT]:</span>
                      <pre className="text-light mb-0" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                        {originalOutput.stdout}
                      </pre>
                    </div>
                  )}

                  {/* STDERR / RUNTIME ERROR */}
                  {originalOutput.stderr && (
                    <div className="mt-2 p-2 rounded bg-danger bg-opacity-10 border border-danger border-opacity-30">
                      <span className="text-danger fw-bold d-block mb-1">[STDERR / RUNTIME ERROR]:</span>
                      <pre className="text-danger-subtle mb-0" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                        {originalOutput.stderr}
                      </pre>
                    </div>
                  )}

                  {!originalOutput.stdout && !originalOutput.stderr && (
                    <div className="text-muted italic">Program executed successfully with no output emitted.</div>
                  )}
                </>
              ) : (
                <div className="text-muted py-4 text-center">
                  Click <strong className="text-success">▶ Run Original</strong> above to execute code and view real output.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* TRANSLATED CODE OUTPUT */}
        {(translatedOutput || onRunTranslated) && (
          <div className="col-lg-6">
            <div className="bg-dark rounded-3 border border-secondary border-opacity-50 overflow-hidden">
              <div className="bg-black bg-opacity-60 px-3 py-2 d-flex justify-content-between align-items-center border-bottom border-secondary border-opacity-25">
                <span className="font-mono small text-warning fw-bold d-flex align-items-center gap-2">
                  <Code2 size={16} /> Translated Execution Output ({targetLang ? targetLang.toUpperCase() : 'JS'})
                </span>

                {translatedOutput && (
                  <div className="d-flex align-items-center gap-2">
                    <span className={`badge ${translatedOutput.success ? 'bg-success bg-opacity-25 text-success border border-success border-opacity-50' : 'bg-danger bg-opacity-25 text-danger border border-danger border-opacity-50'} d-flex align-items-center gap-1`}>
                      {translatedOutput.success ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                      {translatedOutput.success ? 'Exit Code 0' : `Exit Code ${translatedOutput.exitCode ?? 1}`}
                    </span>
                    <span className="badge bg-secondary bg-opacity-30 text-muted font-mono d-flex align-items-center gap-1">
                      <Clock size={12} /> {translatedOutput.executionTimeMs}ms
                    </span>
                  </div>
                )}
              </div>

              <div className="p-3 font-mono small" style={{ minHeight: '180px', maxHeight: '350px', overflowY: 'auto', background: '#090d16' }}>
                {isExecutingTranslated ? (
                  <div className="text-warning d-flex align-items-center gap-2 py-4 justify-content-center">
                    <div className="spinner-border spinner-border-sm text-warning" role="status"></div>
                    <span>Running translated {targetLang} code via backend execution engine...</span>
                  </div>
                ) : translatedOutput ? (
                  <>
                    {/* STDOUT */}
                    {translatedOutput.stdout && (
                      <div className="mb-2">
                        <span className="text-success fw-bold d-block mb-1">[STDOUT]:</span>
                        <pre className="text-light mb-0" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                          {translatedOutput.stdout}
                        </pre>
                      </div>
                    )}

                    {/* STDERR / RUNTIME ERROR */}
                    {translatedOutput.stderr && (
                      <div className="mt-2 p-2 rounded bg-danger bg-opacity-10 border border-danger border-opacity-30">
                        <span className="text-danger fw-bold d-block mb-1">[STDERR / RUNTIME ERROR]:</span>
                        <pre className="text-danger-subtle mb-0" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                          {translatedOutput.stderr}
                        </pre>
                      </div>
                    )}

                    {!translatedOutput.stdout && !translatedOutput.stderr && (
                      <div className="text-muted italic">Translated program executed successfully with no output emitted.</div>
                    )}
                  </>
                ) : (
                  <div className="text-muted py-4 text-center">
                    Click <strong className="text-warning">▶ Run Translated</strong> above to execute translated code and compare results.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
