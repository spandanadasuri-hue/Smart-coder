const { execFile, exec } = require('child_process');
const fs = require('fs').promises;
const path = require('path');
const os = require('os');
const crypto = require('crypto');

class ExecutionService {
  constructor() {
    this.tempDir = path.join(os.tmpdir(), 'smart-coder-exec');
    this.initTempDir();
  }

  async initTempDir() {
    try {
      await fs.mkdir(this.tempDir, { recursive: true });
    } catch (err) {
      console.error('Failed to create execution temp directory:', err);
    }
  }

  /**
   * Securely execute code based on language
   * @param {string} code - Code string to execute
   * @param {string} language - Target language ('python', 'javascript', 'typescript', etc.)
   * @returns {Promise<{success: boolean, stdout: string, stderr: string, exitCode: number, executionTimeMs: number, language: string}>}
   */
  async executeCode(code, language = 'python') {
    if (!code || typeof code !== 'string') {
      return {
        success: false,
        stdout: '',
        stderr: 'Error: No code provided for execution.',
        exitCode: 1,
        executionTimeMs: 0,
        language
      };
    }

    const lang = language.toLowerCase();
    const id = crypto.randomUUID().substring(0, 8);
    const startTime = Date.now();

    try {
      await this.initTempDir();

      switch (lang) {
        case 'python':
          return await this.runPython(code, id, startTime);
        case 'javascript':
        case 'js':
          return await this.runNodeJS(code, id, startTime);
        case 'typescript':
        case 'ts':
          return await this.runTypeScript(code, id, startTime);
        case 'go':
          return await this.runGo(code, id, startTime);
        case 'cpp':
        case 'c++':
          return await this.runCpp(code, id, startTime);
        case 'java':
          return await this.runJava(code, id, startTime);
        case 'rust':
          return await this.runRust(code, id, startTime);
        default:
          return {
            success: false,
            stdout: '',
            stderr: `Execution for language '${language}' is not directly supported on this environment.`,
            exitCode: 1,
            executionTimeMs: Date.now() - startTime,
            language
          };
      }
    } catch (err) {
      return {
        success: false,
        stdout: '',
        stderr: err.message || 'Execution failed due to server exception.',
        exitCode: 1,
        executionTimeMs: Date.now() - startTime,
        language
      };
    }
  }

  /**
   * Helper to execute process with timeout
   */
  runProcess(command, args, options = {}, timeoutMs = 7000) {
    return new Promise((resolve) => {
      let isSettled = false;
      const startTime = Date.now();

      const proc = execFile(command, args, { ...options, timeout: timeoutMs }, (error, stdout, stderr) => {
        if (isSettled) return;
        isSettled = true;

        const executionTimeMs = Date.now() - startTime;
        if (error) {
          const isTimeout = error.killed || error.signal === 'SIGTERM';
          resolve({
            success: false,
            stdout: stdout || '',
            stderr: isTimeout ? `Execution Timeout (${timeoutMs / 1000}s exceeded)` : (stderr || error.message),
            exitCode: error.code || 1,
            executionTimeMs
          });
        } else {
          resolve({
            success: true,
            stdout: stdout || '',
            stderr: stderr || '',
            exitCode: 0,
            executionTimeMs
          });
        }
      });
    });
  }

  /**
   * Run Python Code
   */
  async runPython(code, id, startTime) {
    let codeToRun = code;
    // Auto-append sample execution if code is purely a function definition without print or top-level calls
    if (!code.includes('print(') && code.includes('def find_duplicates')) {
      codeToRun += `\n\n# Auto-generated execution test\nif __name__ == '__main__':\n    test_input = [1, 2, 2, 3, 4, 4, 5, 8, 8, 9]\n    print("Input Array:", test_input)\n    print("Result:", find_duplicates(test_input))\n`;
    }

    const filePath = path.join(this.tempDir, `script_${id}.py`);
    await fs.writeFile(filePath, codeToRun, 'utf-8');

    try {
      const result = await this.runProcess('python', [filePath]);
      return { ...result, language: 'python' };
    } finally {
      await fs.unlink(filePath).catch(() => {});
    }
  }

  /**
   * Run Node.js JavaScript Code
   */
  async runNodeJS(code, id, startTime) {
    let codeToRun = code;
    if (!code.includes('console.log') && code.includes('findDuplicates')) {
      codeToRun += `\n\n// Auto-generated execution test\nconst testInput = [1, 2, 2, 3, 4, 4, 5, 8, 8, 9];\nconsole.log("Input Array:", testInput);\nif (typeof findDuplicates === 'function') {\n  console.log("Result:", findDuplicates(testInput));\n}\n`;
    }

    const filePath = path.join(this.tempDir, `script_${id}.js`);
    await fs.writeFile(filePath, codeToRun, 'utf-8');

    try {
      const result = await this.runProcess('node', [filePath]);
      return { ...result, language: 'javascript' };
    } finally {
      await fs.unlink(filePath).catch(() => {});
    }
  }

  /**
   * Run TypeScript Code (Transpiles via simple regex/eval or node execution)
   */
  async runTypeScript(code, id, startTime) {
    // Strip type annotations for fast node execution
    const jsCode = code
      .replace(/:\s*number\[\]/g, '')
      .replace(/:\s*number/g, '')
      .replace(/:\s*string/g, '')
      .replace(/:\s*boolean/g, '')
      .replace(/:\s*any/g, '')
      .replace(/:\s*void/g, '');

    return await this.runNodeJS(jsCode, id, startTime);
  }

  /**
   * Run Go Code
   */
  async runGo(code, id, startTime) {
    let codeToRun = code;
    if (!code.includes('package main')) {
      codeToRun = `package main\nimport "fmt"\n` + code;
    }
    if (!codeToRun.includes('func main()')) {
      codeToRun += `\nfunc main() {\n    test := []int{1, 2, 2, 3, 4, 4, 5, 8, 8, 9}\n    fmt.Println("Input Array:", test)\n    fmt.Println("Result:", findDuplicates(test))\n}\n`;
    }

    const filePath = path.join(this.tempDir, `main_${id}.go`);
    await fs.writeFile(filePath, codeToRun, 'utf-8');

    try {
      const result = await this.runProcess('go', ['run', filePath]);
      return { ...result, language: 'go' };
    } catch (err) {
      return {
        success: false,
        stdout: '',
        stderr: 'Go compiler not installed or error executing: ' + err.message,
        exitCode: 1,
        executionTimeMs: Date.now() - startTime,
        language: 'go'
      };
    } finally {
      await fs.unlink(filePath).catch(() => {});
    }
  }

  /**
   * Run C++ Code
   */
  async runCpp(code, id, startTime) {
    let codeToRun = code;
    if (!code.includes('main(')) {
      codeToRun = `#include <iostream>\n` + code + `\nint main() {\n    std::vector<int> test = {1, 2, 2, 3, 4, 4, 5, 8, 8, 9};\n    auto res = findDuplicates(test);\n    std::cout << "Duplicates count: " << res.size() << std::endl;\n    return 0;\n}\n`;
    }

    const sourcePath = path.join(this.tempDir, `main_${id}.cpp`);
    const exePath = path.join(this.tempDir, `main_${id}.exe`);
    await fs.writeFile(sourcePath, codeToRun, 'utf-8');

    try {
      const compileRes = await this.runProcess('g++', ['-o', exePath, sourcePath]);
      if (!compileRes.success) {
        return { ...compileRes, language: 'cpp' };
      }
      const execRes = await this.runProcess(exePath, []);
      return { ...execRes, language: 'cpp' };
    } catch (err) {
      return {
        success: false,
        stdout: '',
        stderr: 'C++ compiler (g++) not available or failed: ' + err.message,
        exitCode: 1,
        executionTimeMs: Date.now() - startTime,
        language: 'cpp'
      };
    } finally {
      await fs.unlink(sourcePath).catch(() => {});
      await fs.unlink(exePath).catch(() => {});
    }
  }

  /**
   * Run Java Code
   */
  async runJava(code, id, startTime) {
    let codeToRun = code;
    if (!code.includes('public static void main')) {
      codeToRun = `import java.util.*;\npublic class Main_${id} {\n` +
        code.replace('public class Main', `class Helper`) +
        `\npublic static void main(String[] args) {\n  int[] test = {1, 2, 2, 3, 4, 4, 5, 8, 8, 9};\n  System.out.println("Input Array: " + Arrays.toString(test));\n  System.out.println("Result: " + Main.findDuplicates(test));\n}\n}`;
    } else {
      codeToRun = code.replace(/public class \w+/, `public class Main_${id}`);
    }

    const sourcePath = path.join(this.tempDir, `Main_${id}.java`);
    await fs.writeFile(sourcePath, codeToRun, 'utf-8');

    try {
      const compileRes = await this.runProcess('javac', [sourcePath]);
      if (!compileRes.success) {
        return { ...compileRes, language: 'java' };
      }
      const execRes = await this.runProcess('java', ['-cp', this.tempDir, `Main_${id}`]);
      return { ...execRes, language: 'java' };
    } catch (err) {
      return {
        success: false,
        stdout: '',
        stderr: 'Java runtime (javac/java) not available: ' + err.message,
        exitCode: 1,
        executionTimeMs: Date.now() - startTime,
        language: 'java'
      };
    } finally {
      await fs.unlink(sourcePath).catch(() => {});
      await fs.unlink(path.join(this.tempDir, `Main_${id}.class`)).catch(() => {});
    }
  }

  /**
   * Run Rust Code
   */
  async runRust(code, id, startTime) {
    let codeToRun = code;
    if (!code.includes('fn main()')) {
      codeToRun = code + `\nfn main() {\n    let test = vec![1, 2, 2, 3, 4, 4, 5, 8, 8, 9];\n    println!("Input Array: {:?}", test);\n    println!("Result: {:?}", find_duplicates(&test));\n}\n`;
    }

    const sourcePath = path.join(this.tempDir, `main_${id}.rs`);
    const exePath = path.join(this.tempDir, `main_${id}.exe`);
    await fs.writeFile(sourcePath, codeToRun, 'utf-8');

    try {
      const compileRes = await this.runProcess('rustc', ['-o', exePath, sourcePath]);
      if (!compileRes.success) {
        return { ...compileRes, language: 'rust' };
      }
      const execRes = await this.runProcess(exePath, []);
      return { ...execRes, language: 'rust' };
    } catch (err) {
      return {
        success: false,
        stdout: '',
        stderr: 'Rust compiler (rustc) not available: ' + err.message,
        exitCode: 1,
        executionTimeMs: Date.now() - startTime,
        language: 'rust'
      };
    } finally {
      await fs.unlink(sourcePath).catch(() => {});
      await fs.unlink(exePath).catch(() => {});
    }
  }
}

module.exports = new ExecutionService();
