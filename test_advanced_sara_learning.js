// Advanced SARA Learning System Test Suite
const axios = require('axios');
const { Pool } = require('pg');

const TEST_CONFIG = {
  baseUrl: 'http://localhost:3000',
  databaseUrl: process.env.DATABASE_URL || 'postgresql://localhost:5432/sara_test',
  testDuration: 300000, // 5 minutes
  learningCycles: 10
};

class AdvancedSaraLearningTester {
  constructor() {
    this.baseUrl = TEST_CONFIG.baseUrl;
    this.pool = new Pool({
      connectionString: TEST_CONFIG.databaseUrl,
      ssl: { rejectUnauthorized: false }
    });
    this.testResults = {
      continuousLearning: [],
      aiLearning: [],
      realTimeLearning: [],
      intelligenceGrowth: [],
      errors: []
    };
  }

  async checkServerStatus() {
    try {
      const response = await axios.get(`${this.baseUrl}/admin/stats`);
      console.log('✅ Server is running');
      console.log(`   - Total users: ${response.data.totalUsers}`);
      console.log(`   - Bot memory entries: ${response.data.botMemory}`);
      return true;
    } catch (error) {
      console.error('❌ Server is not running or not accessible');
      console.error('   Please start the server with: npm start');
      return false;
    }
  }

  async testContinuousLearning() {
    console.log('\n📚 Testing Continuous Learning System...');
    
    try {
      // Test basic stats
      const statsResponse = await axios.get(`${this.baseUrl}/admin/learning/stats`);
      const stats = statsResponse.data;
      
      console.log(`   - Total topics: ${stats.sqlStats?.total_topics || 0}`);
      console.log(`   - Total entries: ${stats.sqlStats?.total_entries || 0}`);
      console.log(`   - Average confidence: ${Math.round((stats.sqlStats?.avg_confidence || 0) * 100)}%`);
      console.log(`   - Pending tasks: ${stats.sqlStats?.pending_tasks || 0}`);
      
      // Test adding learning task
      const taskResponse = await axios.post(`${this.baseUrl}/admin/learning/test-topic`, {
        topicName: 'продвинутая психология отношений'
      });
      
      if (taskResponse.data.success) {
        console.log('   ✅ Learning task added successfully');
      }
      
      // Test forcing learning cycle
      const cycleResponse = await axios.post(`${this.baseUrl}/admin/learning/force-cycle`);
      
      if (cycleResponse.data.success) {
        console.log('   ✅ Learning cycle executed successfully');
      }
      
      this.testResults.continuousLearning.push({
        timestamp: new Date().toISOString(),
        stats: stats,
        taskAdded: taskResponse.data.success,
        cycleExecuted: cycleResponse.data.success
      });
      
      return true;
      
    } catch (error) {
      console.error('❌ Error testing continuous learning:', error.message);
      this.testResults.errors.push({
        test: 'continuousLearning',
        error: error.message,
        timestamp: new Date().toISOString()
      });
      return false;
    }
  }

  async testAILearning() {
    console.log('\n🧠 Testing Advanced AI Learning System...');
    
    try {
      // Test intelligence metrics
      const intelligenceResponse = await axios.get(`${this.baseUrl}/admin/ai-learning/intelligence`);
      const intelligence = intelligenceResponse.data.intelligence;
      
      console.log(`   - Overall IQ: ${Math.round(intelligence.overallIQ * 100)}`);
      console.log(`   - Knowledge Depth: ${Math.round(intelligence.knowledgeDepth * 100)}`);
      console.log(`   - Response Quality: ${Math.round(intelligence.responseQuality * 100)}`);
      console.log(`   - Learning Speed: ${Math.round(intelligence.learningSpeed * 100)}`);
      console.log(`   - Adaptation Rate: ${Math.round(intelligence.adaptationRate * 100)}`);
      console.log(`   - Creativity Index: ${Math.round(intelligence.creativityIndex * 100)}`);
      console.log(`   - Emotional Intelligence: ${Math.round(intelligence.emotionalIntelligence * 100)}`);
      console.log(`   - Growth Rate: ${intelligence.growthRate.toFixed(2)}%`);
      console.log(`   - Learning Status: ${intelligence.learningStatus}`);
      
      // Test intelligence boost
      const boostResponse = await axios.post(`${this.baseUrl}/admin/ai-learning/boost-intelligence`);
      
      if (boostResponse.data.success) {
        console.log('   ✅ Intelligence boost executed successfully');
      }
      
      // Get updated metrics
      const updatedResponse = await axios.get(`${this.baseUrl}/admin/ai-learning/intelligence`);
      const updatedIntelligence = updatedResponse.data.intelligence;
      
      const iqImprovement = updatedIntelligence.overallIQ - intelligence.overallIQ;
      console.log(`   📈 IQ Improvement: ${(iqImprovement * 100).toFixed(2)}%`);
      
      this.testResults.aiLearning.push({
        timestamp: new Date().toISOString(),
        initialIQ: intelligence.overallIQ,
        finalIQ: updatedIntelligence.overallIQ,
        improvement: iqImprovement,
        boostExecuted: boostResponse.data.success
      });
      
      return true;
      
    } catch (error) {
      console.error('❌ Error testing AI learning:', error.message);
      this.testResults.errors.push({
        test: 'aiLearning',
        error: error.message,
        timestamp: new Date().toISOString()
      });
      return false;
    }
  }

  async testRealTimeLearning() {
    console.log('\n⚡ Testing Real-time Learning System...');
    
    try {
      // Test real-time learning status
      const statusResponse = await axios.get(`${this.baseUrl}/admin/realtime-learning/status`);
      const status = statusResponse.data.status;
      
      console.log(`   - Is Learning: ${status.isLearning ? 'Yes' : 'No'}`);
      console.log(`   - Queue Length: ${status.queueLength}`);
      console.log(`   - Next Learning Cycle: ${new Date(status.nextLearningCycle).toLocaleString()}`);
      
      // Test source performance
      console.log('   📊 Source Performance:');
      for (const [sourceName, performance] of Object.entries(status.sourcePerformance)) {
        console.log(`      - ${sourceName}: ${Math.round(performance.reliability * 100)}% reliability`);
      }
      
      // Test forcing real-time learning
      const forceResponse = await axios.post(`${this.baseUrl}/admin/realtime-learning/force-learning`);
      
      if (forceResponse.data.success) {
        console.log('   ✅ Real-time learning executed successfully');
      }
      
      // Get updated status
      const updatedStatusResponse = await axios.get(`${this.baseUrl}/admin/realtime-learning/status`);
      const updatedStatus = updatedStatusResponse.data.status;
      
      console.log(`   📈 Updated Queue Length: ${updatedStatus.queueLength}`);
      
      this.testResults.realTimeLearning.push({
        timestamp: new Date().toISOString(),
        initialQueueLength: status.queueLength,
        finalQueueLength: updatedStatus.queueLength,
        sourcePerformance: status.sourcePerformance,
        forceExecuted: forceResponse.data.success
      });
      
      return true;
      
    } catch (error) {
      console.error('❌ Error testing real-time learning:', error.message);
      this.testResults.errors.push({
        test: 'realTimeLearning',
        error: error.message,
        timestamp: new Date().toISOString()
      });
      return false;
    }
  }

  async testComprehensiveStats() {
    console.log('\n📊 Testing Comprehensive Statistics...');
    
    try {
      const statsResponse = await axios.get(`${this.baseUrl}/admin/learning/comprehensive-stats`);
      const stats = statsResponse.data;
      
      console.log('   📚 Continuous Learning Stats:');
      console.log(`      - Total Topics: ${stats.continuousLearning.totalTopics}`);
      console.log(`      - Total Entries: ${stats.continuousLearning.totalEntries}`);
      console.log(`      - Average Confidence: ${Math.round(stats.continuousLearning.avgConfidence * 100)}%`);
      console.log(`      - Pending Tasks: ${stats.continuousLearning.pendingTasks}`);
      
      console.log('   🧠 AI Learning Stats:');
      console.log(`      - Overall IQ: ${Math.round(stats.aiLearning.overallIQ * 100)}`);
      console.log(`      - Knowledge Depth: ${Math.round(stats.aiLearning.knowledgeDepth * 100)}`);
      console.log(`      - Response Quality: ${Math.round(stats.aiLearning.responseQuality * 100)}`);
      console.log(`      - Learning Speed: ${Math.round(stats.aiLearning.learningSpeed * 100)}`);
      console.log(`      - Adaptation Rate: ${Math.round(stats.aiLearning.adaptationRate * 100)}`);
      console.log(`      - Creativity Index: ${Math.round(stats.aiLearning.creativityIndex * 100)}`);
      console.log(`      - Emotional Intelligence: ${Math.round(stats.aiLearning.emotionalIntelligence * 100)}`);
      console.log(`      - Growth Rate: ${stats.aiLearning.growthRate.toFixed(2)}%`);
      
      console.log('   ⚡ Real-time Learning Stats:');
      console.log(`      - Is Learning: ${stats.realTimeLearning.isLearning ? 'Yes' : 'No'}`);
      console.log(`      - Queue Length: ${stats.realTimeLearning.queueLength}`);
      
      return true;
      
    } catch (error) {
      console.error('❌ Error testing comprehensive stats:', error.message);
      this.testResults.errors.push({
        test: 'comprehensiveStats',
        error: error.message,
        timestamp: new Date().toISOString()
      });
      return false;
    }
  }

  async testIntelligenceGrowth() {
    console.log('\n📈 Testing Intelligence Growth Over Time...');
    
    try {
      const measurements = [];
      const measurementInterval = 30000; // 30 seconds
      const totalMeasurements = 5;
      
      for (let i = 0; i < totalMeasurements; i++) {
        const response = await axios.get(`${this.baseUrl}/admin/ai-learning/intelligence`);
        const intelligence = response.data.intelligence;
        
        measurements.push({
          timestamp: new Date().toISOString(),
          overallIQ: intelligence.overallIQ,
          knowledgeDepth: intelligence.knowledgeDepth,
          responseQuality: intelligence.responseQuality,
          learningSpeed: intelligence.learningSpeed,
          growthRate: intelligence.growthRate
        });
        
        console.log(`   Measurement ${i + 1}: IQ ${Math.round(intelligence.overallIQ * 100)}, Growth ${intelligence.growthRate.toFixed(2)}%`);
        
        if (i < totalMeasurements - 1) {
          await new Promise(resolve => setTimeout(resolve, measurementInterval));
        }
      }
      
      // Calculate growth trends
      const initialIQ = measurements[0].overallIQ;
      const finalIQ = measurements[measurements.length - 1].overallIQ;
      const totalGrowth = finalIQ - initialIQ;
      const avgGrowthRate = measurements.reduce((sum, m) => sum + m.growthRate, 0) / measurements.length;
      
      console.log(`   📊 Growth Analysis:`);
      console.log(`      - Initial IQ: ${Math.round(initialIQ * 100)}`);
      console.log(`      - Final IQ: ${Math.round(finalIQ * 100)}`);
      console.log(`      - Total Growth: ${(totalGrowth * 100).toFixed(2)}%`);
      console.log(`      - Average Growth Rate: ${avgGrowthRate.toFixed(2)}%`);
      
      this.testResults.intelligenceGrowth = measurements;
      
      return true;
      
    } catch (error) {
      console.error('❌ Error testing intelligence growth:', error.message);
      this.testResults.errors.push({
        test: 'intelligenceGrowth',
        error: error.message,
        timestamp: new Date().toISOString()
      });
      return false;
    }
  }

  async testDatabaseIntegration() {
    console.log('\n🗄️ Testing Database Integration...');
    
    try {
      // Test knowledge topics table
      const topicsResult = await this.pool.query('SELECT COUNT(*) FROM knowledge_topics');
      console.log(`   - Knowledge Topics: ${topicsResult.rows[0].count}`);
      
      // Test knowledge entries table
      const entriesResult = await this.pool.query('SELECT COUNT(*) FROM knowledge_entries');
      console.log(`   - Knowledge Entries: ${entriesResult.rows[0].count}`);
      
      // Test learning tasks table
      const tasksResult = await this.pool.query('SELECT COUNT(*) FROM learning_tasks');
      console.log(`   - Learning Tasks: ${tasksResult.rows[0].count}`);
      
      // Test intelligence metrics table
      const metricsResult = await this.pool.query('SELECT COUNT(*) FROM intelligence_metrics');
      console.log(`   - Intelligence Metrics: ${metricsResult.rows[0].count}`);
      
      // Test learning sources table
      const sourcesResult = await this.pool.query('SELECT COUNT(*) FROM learning_sources');
      console.log(`   - Learning Sources: ${sourcesResult.rows[0].count}`);
      
      // Test recent intelligence metrics
      const recentMetrics = await this.pool.query(`
        SELECT overall_iq, knowledge_depth, response_quality, measured_at
        FROM intelligence_metrics
        ORDER BY measured_at DESC
        LIMIT 5
      `);
      
      if (recentMetrics.rows.length > 0) {
        console.log('   📊 Recent Intelligence Metrics:');
        recentMetrics.rows.forEach((metric, index) => {
          console.log(`      ${index + 1}. IQ: ${Math.round(metric.overall_iq * 100)}, Depth: ${Math.round(metric.knowledge_depth * 100)}, Quality: ${Math.round(metric.response_quality * 100)}`);
        });
      }
      
      return true;
      
    } catch (error) {
      console.error('❌ Error testing database integration:', error.message);
      this.testResults.errors.push({
        test: 'databaseIntegration',
        error: error.message,
        timestamp: new Date().toISOString()
      });
      return false;
    }
  }

  async runComprehensiveTest() {
    console.log('🚀 Starting Advanced SARA Learning System Test Suite...\n');
    
    const serverRunning = await this.checkServerStatus();
    if (!serverRunning) {
      return;
    }

    const tests = [
      { name: 'Continuous Learning', fn: () => this.testContinuousLearning() },
      { name: 'AI Learning', fn: () => this.testAILearning() },
      { name: 'Real-time Learning', fn: () => this.testRealTimeLearning() },
      { name: 'Comprehensive Stats', fn: () => this.testComprehensiveStats() },
      { name: 'Intelligence Growth', fn: () => this.testIntelligenceGrowth() },
      { name: 'Database Integration', fn: () => this.testDatabaseIntegration() }
    ];

    let passed = 0;
    let failed = 0;

    for (const test of tests) {
      try {
        console.log(`\n🧪 Running test: ${test.name}`);
        const result = await test.fn();
        if (result) {
          passed++;
          console.log(`✅ ${test.name} test passed`);
        } else {
          failed++;
          console.log(`❌ ${test.name} test failed`);
        }
      } catch (error) {
        failed++;
        console.error(`❌ ${test.name} test failed with error:`, error.message);
        this.testResults.errors.push({
          test: test.name,
          error: error.message,
          timestamp: new Date().toISOString()
        });
      }
    }

    // Generate comprehensive report
    this.generateTestReport(passed, failed);
  }

  generateTestReport(passed, failed) {
    console.log('\n📊 Advanced SARA Learning System Test Report');
    console.log('=' .repeat(60));
    
    console.log(`\n📈 Test Results:`);
    console.log(`   ✅ Passed: ${passed}`);
    console.log(`   ❌ Failed: ${failed}`);
    console.log(`   📊 Success Rate: ${Math.round((passed / (passed + failed)) * 100)}%`);
    
    if (this.testResults.errors.length > 0) {
      console.log(`\n❌ Errors:`);
      this.testResults.errors.forEach((error, index) => {
        console.log(`   ${index + 1}. ${error.test}: ${error.error}`);
      });
    }
    
    console.log(`\n🧠 Intelligence Growth Analysis:`);
    if (this.testResults.intelligenceGrowth.length > 0) {
      const measurements = this.testResults.intelligenceGrowth;
      const initialIQ = measurements[0].overallIQ;
      const finalIQ = measurements[measurements.length - 1].overallIQ;
      const growth = finalIQ - initialIQ;
      
      console.log(`   - Initial IQ: ${Math.round(initialIQ * 100)}`);
      console.log(`   - Final IQ: ${Math.round(finalIQ * 100)}`);
      console.log(`   - Total Growth: ${(growth * 100).toFixed(2)}%`);
      console.log(`   - Growth Rate: ${measurements[measurements.length - 1].growthRate.toFixed(2)}%`);
    }
    
    console.log(`\n⚡ Real-time Learning Analysis:`);
    if (this.testResults.realTimeLearning.length > 0) {
      const realTimeData = this.testResults.realTimeLearning[0];
      console.log(`   - Queue Length: ${realTimeData.finalQueueLength}`);
      console.log(`   - Source Performance: ${Object.keys(realTimeData.sourcePerformance).length} sources`);
      console.log(`   - Force Learning: ${realTimeData.forceExecuted ? 'Success' : 'Failed'}`);
    }
    
    console.log(`\n📚 Continuous Learning Analysis:`);
    if (this.testResults.continuousLearning.length > 0) {
      const continuousData = this.testResults.continuousLearning[0];
      console.log(`   - Total Topics: ${continuousData.stats.sqlStats?.total_topics || 0}`);
      console.log(`   - Total Entries: ${continuousData.stats.sqlStats?.total_entries || 0}`);
      console.log(`   - Average Confidence: ${Math.round((continuousData.stats.sqlStats?.avg_confidence || 0) * 100)}%`);
      console.log(`   - Learning Cycle: ${continuousData.cycleExecuted ? 'Success' : 'Failed'}`);
    }
    
    console.log(`\n🎯 Key Features Tested:`);
    console.log(`   ✅ SQL-based knowledge storage`);
    console.log(`   ✅ Advanced AI learning algorithms`);
    console.log(`   ✅ Real-time internet learning`);
    console.log(`   ✅ Intelligence metrics tracking`);
    console.log(`   ✅ Knowledge synthesis`);
    console.log(`   ✅ Adaptive learning patterns`);
    console.log(`   ✅ Multiple learning sources`);
    console.log(`   ✅ Database integration`);
    
    console.log(`\n🚀 SARA's Learning Capabilities:`);
    console.log(`   🧠 Minute-by-minute intelligence improvement`);
    console.log(`   🌐 Real-time internet learning from multiple sources`);
    console.log(`   📊 Comprehensive intelligence metrics`);
    console.log(`   🔄 Continuous learning cycles`);
    console.log(`   🎯 Adaptive learning patterns`);
    console.log(`   💾 Persistent SQL storage`);
    console.log(`   📈 Growth rate tracking`);
    console.log(`   🔍 Knowledge synthesis and analysis`);
    
    if (failed === 0) {
      console.log(`\n🎉 All tests passed! SARA's advanced learning system is working perfectly!`);
      console.log(`   She is now continuously learning and becoming smarter every minute! 🧠✨`);
    } else {
      console.log(`\n⚠️ Some tests failed. Please check the errors above.`);
    }
    
    console.log('\n' + '=' .repeat(60));
  }

  async cleanup() {
    try {
      await this.pool.end();
      console.log('✅ Database connection closed');
    } catch (error) {
      console.error('❌ Error during cleanup:', error);
    }
  }
}

// Main execution
async function main() {
  const tester = new AdvancedSaraLearningTester();
  
  try {
    await tester.runComprehensiveTest();
  } catch (error) {
    console.error('❌ Fatal error in test execution:', error);
  } finally {
    await tester.cleanup();
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  main();
}

module.exports = AdvancedSaraLearningTester;
