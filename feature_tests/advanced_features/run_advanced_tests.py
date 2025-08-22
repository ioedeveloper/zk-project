#!/usr/bin/env python3
"""
Advanced Language Features Test Runner

This script compiles and analyzes advanced language feature tests for Circom, Noir, and ZoKrates.
It provides comprehensive analysis of compilation results, constraint generation, and performance characteristics.
"""

import os
import subprocess
import json
import time
import sys
from pathlib import Path
from typing import Dict, List, Any

class AdvancedFeaturesTester:
    def __init__(self, base_path: str):
        self.base_path = Path(base_path)
        self.results = {
            'circom': {},
            'noir': {},
            'zokrates': {}
        }
        
    def run_command(self, command: List[str], cwd: str = None) -> Dict[str, Any]:
        """Run a command and return execution results."""
        start_time = time.time()
        try:
            result = subprocess.run(
                command,
                cwd=cwd,
                capture_output=True,
                text=True,
                timeout=300  # 5 minute timeout
            )
            execution_time = time.time() - start_time
            
            return {
                'success': result.returncode == 0,
                'stdout': result.stdout,
                'stderr': result.stderr,
                'return_code': result.returncode,
                'execution_time': execution_time
            }
        except subprocess.TimeoutExpired:
            return {
                'success': False,
                'stdout': '',
                'stderr': 'Command timed out after 5 minutes',
                'return_code': -1,
                'execution_time': 300
            }
        except Exception as e:
            return {
                'success': False,
                'stdout': '',
                'stderr': str(e),
                'return_code': -1,
                'execution_time': time.time() - start_time
            }
    
    def test_circom_features(self):
        """Test Circom advanced features."""
        print("Testing Circom advanced features...")
        
        circom_path = self.base_path / 'circom'
        if not circom_path.exists():
            print("  Circom directory not found, skipping...")
            return
        
        for test_dir in circom_path.iterdir():
            if test_dir.is_dir():
                test_name = test_dir.name
                print(f"  Testing {test_name}...")
                
                # Look for .circom files
                circom_files = list(test_dir.glob('*.circom'))
                if not circom_files:
                    print(f"    No .circom files found in {test_name}")
                    continue
                
                for circom_file in circom_files:
                    print(f"    Compiling {circom_file.name}...")
                    
                    # Compile the circuit
                    result = self.run_command([
                        'circom', str(circom_file), 
                        '--r1cs', '--wasm', '--sym'
                    ], cwd=str(test_dir))
                    
                    self.results['circom'][f"{test_name}_{circom_file.stem}"] = {
                        'file': str(circom_file),
                        'compilation': result,
                        'output_files': self._get_circom_outputs(test_dir)
                    }
                    
                    if result['success']:
                        print(f"      ✅ Compilation successful ({result['execution_time']:.2f}s)")
                    else:
                        print(f"      ❌ Compilation failed: {result['stderr']}")
    
    def test_noir_features(self):
        """Test Noir advanced features."""
        print("Testing Noir advanced features...")
        
        noir_path = self.base_path / 'noir'
        if not noir_path.exists():
            print("  Noir directory not found, skipping...")
            return
        
        for test_dir in noir_path.iterdir():
            if test_dir.is_dir():
                test_name = test_dir.name
                print(f"  Testing {test_name}...")
                
                # Check if it's a Noir project
                nargo_toml = test_dir / 'Nargo.toml'
                if not nargo_toml.exists():
                    print(f"    No Nargo.toml found in {test_name}, skipping...")
                    continue
                
                print(f"    Checking {test_name}...")
                check_result = self.run_command(['nargo', 'check'], cwd=str(test_dir))
                
                if check_result['success']:
                    print(f"      ✅ Check successful ({check_result['execution_time']:.2f}s)")
                    
                    print(f"    Compiling {test_name}...")
                    compile_result = self.run_command(['nargo', 'compile'], cwd=str(test_dir))
                    
                    if compile_result['success']:
                        print(f"      ✅ Compilation successful ({compile_result['execution_time']:.2f}s)")
                        
                        # Try to execute
                        print(f"    Executing {test_name}...")
                        execute_result = self.run_command(['nargo', 'execute'], cwd=str(test_dir))
                        
                        if execute_result['success']:
                            print(f"      ✅ Execution successful ({execute_result['execution_time']:.2f}s)")
                        else:
                            print(f"      ⚠️  Execution failed: {execute_result['stderr']}")
                    else:
                        print(f"      ❌ Compilation failed: {compile_result['stderr']}")
                else:
                    print(f"      ❌ Check failed: {check_result['stderr']}")
                
                self.results['noir'][test_name] = {
                    'check': check_result,
                    'compile': compile_result if check_result['success'] else None,
                    'execute': execute_result if check_result['success'] and compile_result['success'] else None,
                    'output_files': self._get_noir_outputs(test_dir)
                }
    
    def test_zokrates_features(self):
        """Test ZoKrates advanced features."""
        print("Testing ZoKrates advanced features...")
        
        zokrates_path = self.base_path / 'zokrates'
        if not zokrates_path.exists():
            print("  ZoKrates directory not found, skipping...")
            return
        
        # Check if ZoKrates is available
        zokrates_check = self.run_command(['which', 'zokrates'])
        if not zokrates_check['success']:
            print("  ZoKrates not found in PATH, skipping...")
            return
        
        for test_dir in zokrates_path.iterdir():
            if test_dir.is_dir():
                test_name = test_dir.name
                print(f"  Testing {test_name}...")
                
                # Look for .zok files
                zok_files = list(test_dir.glob('*.zok'))
                if not zok_files:
                    print(f"    No .zok files found in {test_name}")
                    continue
                
                for zok_file in zok_files:
                    print(f"    Compiling {zok_file.name}...")
                    
                    # Compile the circuit
                    result = self.run_command([
                        'zokrates', 'compile', '-i', str(zok_file)
                    ], cwd=str(test_dir))
                    
                    self.results['zokrates'][f"{test_name}_{zok_file.stem}"] = {
                        'file': str(zok_file),
                        'compilation': result,
                        'output_files': self._get_zokrates_outputs(test_dir)
                    }
                    
                    if result['success']:
                        print(f"      ✅ Compilation successful ({result['execution_time']:.2f}s)")
                    else:
                        print(f"      ❌ Compilation failed: {result['stderr']}")
    
    def _get_circom_outputs(self, test_dir: Path) -> Dict[str, Any]:
        """Get Circom output file information."""
        outputs = {}
        
        # Check for R1CS files
        r1cs_files = list(test_dir.glob('*.r1cs'))
        for r1cs_file in r1cs_files:
            outputs['r1cs'] = {
                'path': str(r1cs_file),
                'size': r1cs_file.stat().st_size
            }
        
        # Check for WASM files
        wasm_files = list(test_dir.glob('*.wasm'))
        for wasm_file in wasm_files:
            outputs['wasm'] = {
                'path': str(wasm_file),
                'size': wasm_file.stat().st_size
            }
        
        # Check for symbol files
        sym_files = list(test_dir.glob('*.sym'))
        for sym_file in sym_files:
            outputs['sym'] = {
                'path': str(sym_file),
                'size': sym_file.stat().st_size
            }
        
        return outputs
    
    def _get_noir_outputs(self, test_dir: Path) -> Dict[str, Any]:
        """Get Noir output file information."""
        outputs = {}
        
        target_dir = test_dir / 'target'
        if target_dir.exists():
            # Check for JSON files
            json_files = list(target_dir.glob('*.json'))
            for json_file in json_files:
                outputs['json'] = {
                    'path': str(json_file),
                    'size': json_file.stat().st_size
                }
            
            # Check for compressed files
            gz_files = list(target_dir.glob('*.gz'))
            for gz_file in gz_files:
                outputs['gz'] = {
                    'path': str(gz_file),
                    'size': gz_file.stat().st_size
                }
        
        return outputs
    
    def _get_zokrates_outputs(self, test_dir: Path) -> Dict[str, Any]:
        """Get ZoKrates output file information."""
        outputs = {}
        
        # Check for various output files
        for pattern in ['*.r1cs', '*.wasm', '*.sym', 'out']:
            files = list(test_dir.glob(pattern))
            for file in files:
                outputs[file.suffix or file.name] = {
                    'path': str(file),
                    'size': file.stat().st_size
                }
        
        return outputs
    
    def generate_report(self):
        """Generate a comprehensive test report."""
        print("\n" + "="*80)
        print("ADVANCED LANGUAGE FEATURES TEST REPORT")
        print("="*80)
        
        # Summary statistics
        total_tests = 0
        successful_tests = 0
        
        for language, tests in self.results.items():
            print(f"\n{language.upper()} RESULTS:")
            print("-" * 40)
            
            if not tests:
                print("  No tests found")
                continue
            
            language_tests = 0
            language_success = 0
            
            for test_name, test_result in tests.items():
                language_tests += 1
                total_tests += 1
                
                if language == 'circom':
                    success = test_result['compilation']['success']
                elif language == 'noir':
                    success = test_result['check']['success'] if test_result['check'] else False
                else:  # zokrates
                    success = test_result['compilation']['success']
                
                if success:
                    language_success += 1
                    successful_tests += 1
                    status = "✅ PASS"
                else:
                    status = "❌ FAIL"
                
                print(f"  {test_name}: {status}")
                
                # Show output file sizes if available
                if 'output_files' in test_result and test_result['output_files']:
                    for output_type, output_info in test_result['output_files'].items():
                        size_kb = output_info['size'] / 1024
                        print(f"    {output_type}: {size_kb:.1f} KB")
            
            print(f"  Success Rate: {language_success}/{language_tests} ({language_success/language_tests*100:.1f}%)")
        
        print(f"\nOVERALL SUMMARY:")
        print(f"  Total Tests: {total_tests}")
        print(f"  Successful: {successful_tests}")
        print(f"  Failed: {total_tests - successful_tests}")
        print(f"  Overall Success Rate: {successful_tests/total_tests*100:.1f}%")
        
        # Save detailed results to JSON
        report_file = self.base_path / 'advanced_features_report.json'
        with open(report_file, 'w') as f:
            json.dump(self.results, f, indent=2, default=str)
        
        print(f"\nDetailed report saved to: {report_file}")
    
    def run_all_tests(self):
        """Run all advanced feature tests."""
        print("Starting Advanced Language Features Testing Suite")
        print("=" * 60)
        
        self.test_circom_features()
        print()
        self.test_noir_features()
        print()
        self.test_zokrates_features()
        print()
        
        self.generate_report()

def main():
    """Main entry point."""
    if len(sys.argv) > 1:
        base_path = sys.argv[1]
    else:
        base_path = "."
    
    tester = AdvancedFeaturesTester(base_path)
    tester.run_all_tests()

if __name__ == "__main__":
    main()
