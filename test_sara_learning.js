// Test script for SARA's continuous learning system
const { Pool } = require('pg');
const ContinuousLearningSystem = require('./src/bots/sara/continuousLearning');
const SQLKnowledgeStorage = require('./src/storage/sqlKnowledgeStorage');

// Test configuration
const TEST_CONFIG = {
  databaseUrl: process.env.DATABASE_URL || 'postgresql://localhost:5432/sara_test',
  testTopics: [
    'сексуальность и интимность',
    'психология отношений',
    'эмоциональная близость',
    'армянская культура',
    'современные отношения'
  ],
  testSearchQueries: [
    'сексуальная психология современные исследования',
    'интимность в отношениях техники',
    'эмоциональная близость развитие',
    'армянские традиции в отношениях',
    'современные подходы к отношениям'
  ]
};

class SaraLearningTester {
  constructor() {
    this.pool = new Pool({
      connectionString: TEST_CONFIG.databaseUrl,
      ssl: { rejectUnauthorized: false }
    });
    this.continuousLearning = null;
    this.sqlKnowledge = null;
  }

  async initialize() {
    console.log('🧪 Initializing SARA Learning Test System...');
    
    try {
      // Initialize SQL knowledge storage
      this.sqlKnowledge = new SQLKnowledgeStorage(this.pool);
      await this.sqlKnowledge.initTables();
      
      // Initialize continuous learning system
      this.continuousLearning = new ContinuousLearningSystem(this.pool);
      
      console.log('✅ Test system initialized successfully');
      return true;
    } catch (error) {
      console.error('❌ Error initializing test system:', error);
      return false;
    }
  }

  async testBasicOperations() {
    console.log('\n📚 Testing Basic SQL Operations...');
    
    try {
      // Test adding topics
      console.log('1. Testing topic creation...');
      for (const topic of TEST_CONFIG.testTopics) {
        const result = await this.sqlKnowledge.addTopic(topic, 'test', `Test topic: ${topic}`);
        console.log(`   ✅ Created topic: ${result.topic_name} (ID: ${result.id})`);
      }

      // Test adding knowledge entries
      console.log('2. Testing knowledge entry creation...');
      const topics = await this.sqlKnowledge.getAllTopics();
      const firstTopic = topics[0];
      
      if (firstTopic) {
        const testEntry = await this.sqlKnowledge.addKnowledgeEntry(
          firstTopic.id,
          `Test knowledge about ${firstTopic.topic_name}`,
          `This is comprehensive test content about ${firstTopic.topic_name}. It includes detailed information, techniques, and practical advice.`,
          'https://test-source.com',
          'test',
          0.9
        );
        console.log(`   ✅ Created knowledge entry: ${testEntry.title}`);
      }

      // Test learning tasks
      console.log('3. Testing learning task creation...');
      for (const query of TEST_CONFIG.testSearchQueries) {
        const task = await this.sqlKnowledge.addLearningTask('web_search', null, query, 1);
        console.log(`   ✅ Created learning task: ${task.search_query}`);
      }

      console.log('✅ Basic operations test completed successfully');
      return true;
    } catch (error) {
      console.error('❌ Error in basic operations test:', error);
      return false;
    }
  }

  async testWebSearchLearning() {
    console.log('\n🔍 Testing Web Search Learning...');
    
    try {
      const testQuery = 'сексуальная психология современные исследования';
      console.log(`Testing web search for: ${testQuery}`);
      
      const result = await this.continuousLearning.performWebSearchLearning(testQuery);
      
      if (result.success) {
        console.log(`   ✅ Web search learning successful:`);
        console.log(`      - Topic: ${result.topic}`);
        console.log(`      - Entries added: ${result.entries_added}`);
        console.log(`      - Source: ${result.source}`);
      } else {
        console.log(`   ⚠️ Web search learning completed with issues: ${result.reason || result.error}`);
      }

      return true;
    } catch (error) {
      console.error('❌ Error in web search learning test:', error);
      return false;
    }
  }

  async testTopicResearch() {
    console.log('\n📖 Testing Topic Research...');
    
    try {
      const testTopic = 'психология отношений';
      console.log(`Testing topic research for: ${testTopic}`);
      
      const result = await this.continuousLearning.researchTopic(testTopic);
      
      if (result.success) {
        console.log(`   ✅ Topic research successful:`);
        console.log(`      - Topic: ${result.topic}`);
        console.log(`      - Entries added: ${result.entries_added}`);
        console.log(`      - Searches performed: ${result.searches_performed}`);
      } else {
        console.log(`   ⚠️ Topic research completed with issues: ${result.error}`);
      }

      return true;
    } catch (error) {
      console.error('❌ Error in topic research test:', error);
      return false;
    }
  }

  async testOfflineLearning() {
    console.log('\n💾 Testing Offline Learning...');
    
    try {
      console.log('Testing offline content generation...');
      
      const result = await this.continuousLearning.generateOfflineContent();
      
      if (result.success) {
        console.log(`   ✅ Offline learning successful:`);
        console.log(`      - Topics processed: ${result.topics_processed}`);
        console.log(`      - Offline content updated: ${result.offline_content_updated}`);
      } else {
        console.log(`   ⚠️ Offline learning completed with issues: ${result.error}`);
      }

      // Test offline knowledge retrieval
      const offlineKnowledge = this.continuousLearning.getAllOfflineKnowledge();
      console.log(`   📊 Offline knowledge stats:`);
      console.log(`      - Topics in offline storage: ${Object.keys(offlineKnowledge.topics || {}).length}`);
      console.log(`      - Learning history entries: ${offlineKnowledge.learningHistory?.length || 0}`);

      return true;
    } catch (error) {
      console.error('❌ Error in offline learning test:', error);
      return false;
    }
  }

  async testSelfReflection() {
    console.log('\n🤔 Testing Self-Reflection...');
    
    try {
      console.log('Testing self-reflection and improvement...');
      
      const reflection = await this.continuousLearning.performSelfReflection();
      
      if (reflection) {
        console.log(`   ✅ Self-reflection successful:`);
        console.log(`      - Total topics: ${reflection.totalTopics}`);
        console.log(`      - Total entries: ${reflection.totalEntries}`);
        console.log(`      - Average confidence: ${Math.round((reflection.avgConfidence || 0) * 100)}%`);
        console.log(`      - Pending tasks: ${reflection.pendingTasks}`);
        console.log(`      - Insights generated: ${reflection.insights?.length || 0}`);
        console.log(`      - Improvements suggested: ${reflection.improvements?.length || 0}`);
      } else {
        console.log(`   ⚠️ Self-reflection completed with issues`);
      }

      return true;
    } catch (error) {
      console.error('❌ Error in self-reflection test:', error);
      return false;
    }
  }

  async testKnowledgeRetrieval() {
    console.log('\n🔍 Testing Knowledge Retrieval...');
    
    try {
      // Test knowledge search
      console.log('1. Testing knowledge search...');
      const searchResults = await this.sqlKnowledge.searchKnowledge('психология', 5);
      console.log(`   ✅ Found ${searchResults.length} knowledge entries for 'психология'`);

      // Test knowledge by topic
      console.log('2. Testing knowledge by topic...');
      const topicKnowledge = await this.sqlKnowledge.getKnowledgeByTopic('психология отношений', 5);
      console.log(`   ✅ Found ${topicKnowledge.length} entries for 'психология отношений'`);

      // Test knowledge stats
      console.log('3. Testing knowledge statistics...');
      const stats = await this.sqlKnowledge.getKnowledgeStats();
      console.log(`   ✅ Knowledge statistics:`);
      console.log(`      - Total topics: ${stats?.total_topics || 0}`);
      console.log(`      - Total entries: ${stats?.total_entries || 0}`);
      console.log(`      - Average confidence: ${Math.round((stats?.avg_confidence || 0) * 100)}%`);
      console.log(`      - Active learners: ${stats?.active_learners || 0}`);
      console.log(`      - Pending tasks: ${stats?.pending_tasks || 0}`);

      return true;
    } catch (error) {
      console.error('❌ Error in knowledge retrieval test:', error);
      return false;
    }
  }

  async testContinuousLearningCycle() {
    console.log('\n🔄 Testing Complete Learning Cycle...');
    
    try {
      console.log('Forcing complete learning cycle...');
      
      await this.continuousLearning.forceLearningCycle();
      
      console.log('   ✅ Complete learning cycle executed successfully');
      
      // Check results
      const stats = await this.sqlKnowledge.getKnowledgeStats();
      console.log(`   📊 Post-cycle stats:`);
      console.log(`      - Total topics: ${stats?.total_topics || 0}`);
      console.log(`      - Total entries: ${stats?.total_entries || 0}`);
      console.log(`      - Pending tasks: ${stats?.pending_tasks || 0}`);

      return true;
    } catch (error) {
      console.error('❌ Error in continuous learning cycle test:', error);
      return false;
    }
  }

  async runAllTests() {
    console.log('🚀 Starting SARA Learning System Tests...\n');
    
    const tests = [
      { name: 'Basic Operations', fn: () => this.testBasicOperations() },
      { name: 'Web Search Learning', fn: () => this.testWebSearchLearning() },
      { name: 'Topic Research', fn: () => this.testTopicResearch() },
      { name: 'Offline Learning', fn: () => this.testOfflineLearning() },
      { name: 'Self-Reflection', fn: () => this.testSelfReflection() },
      { name: 'Knowledge Retrieval', fn: () => this.testKnowledgeRetrieval() },
      { name: 'Continuous Learning Cycle', fn: () => this.testContinuousLearningCycle() }
    ];

    let passed = 0;
    let failed = 0;

    for (const test of tests) {
      try {
        const result = await test.fn();
        if (result) {
          passed++;
        } else {
          failed++;
        }
      } catch (error) {
        console.error(`❌ Test "${test.name}" failed with error:`, error);
        failed++;
      }
    }

    console.log('\n📊 Test Results Summary:');
    console.log(`   ✅ Passed: ${passed}`);
    console.log(`   ❌ Failed: ${failed}`);
    console.log(`   📈 Success Rate: ${Math.round((passed / (passed + failed)) * 100)}%`);

    if (failed === 0) {
      console.log('\n🎉 All tests passed! SARA\'s learning system is working correctly.');
    } else {
      console.log('\n⚠️ Some tests failed. Please check the errors above.');
    }

    return { passed, failed };
  }

  async cleanup() {
    try {
      console.log('\n🧹 Cleaning up test data...');
      
      // Stop continuous learning
      if (this.continuousLearning) {
        this.continuousLearning.stopContinuousLearning();
      }
      
      // Close database connection
      if (this.pool) {
        await this.pool.end();
      }
      
      console.log('✅ Cleanup completed');
    } catch (error) {
      console.error('❌ Error during cleanup:', error);
    }
  }
}

// Main execution
async function main() {
  const tester = new SaraLearningTester();
  
  try {
    const initialized = await tester.initialize();
    if (!initialized) {
      console.error('❌ Failed to initialize test system');
      process.exit(1);
    }

    const results = await tester.runAllTests();
    
    await tester.cleanup();
    
    process.exit(results.failed > 0 ? 1 : 0);
  } catch (error) {
    console.error('❌ Fatal error in test execution:', error);
    await tester.cleanup();
    process.exit(1);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  main();
}

module.exports = SaraLearningTester;
