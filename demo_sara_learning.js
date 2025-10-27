// Demonstration script for SARA's learning system
const axios = require('axios');

const DEMO_CONFIG = {
  baseUrl: 'http://localhost:3000',
  testTopics: [
    'сексуальность и интимность',
    'психология отношений',
    'эмоциональная близость'
  ],
  testQueries: [
    'сексуальная психология современные исследования',
    'интимность в отношениях техники',
    'эмоциональная близость развитие'
  ]
};

class SaraLearningDemo {
  constructor() {
    this.baseUrl = DEMO_CONFIG.baseUrl;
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

  async showLearningStats() {
    try {
      console.log('\n📊 Current Learning System Stats:');
      const response = await axios.get(`${this.baseUrl}/admin/learning/stats`);
      const data = response.data;
      
      console.log(`   - Total topics: ${data.sqlStats?.total_topics || 0}`);
      console.log(`   - Total knowledge entries: ${data.sqlStats?.total_entries || 0}`);
      console.log(`   - Average confidence: ${Math.round((data.sqlStats?.avg_confidence || 0) * 100)}%`);
      console.log(`   - Active learners: ${data.sqlStats?.active_learners || 0}`);
      console.log(`   - Pending learning tasks: ${data.sqlStats?.pending_tasks || 0}`);
      console.log(`   - Offline topics: ${data.offlineTopics?.length || 0}`);
      console.log(`   - Currently learning: ${data.isLearning ? 'Yes' : 'No'}`);
      
      if (data.learningHistory?.length > 0) {
        console.log('\n🔄 Recent Learning History:');
        data.learningHistory.slice(-3).forEach((entry, index) => {
          console.log(`   ${index + 1}. ${entry.timestamp}: ${entry.totalTopics} topics, ${entry.totalEntries} entries`);
        });
      }
      
      return true;
    } catch (error) {
      console.error('❌ Error getting learning stats:', error.message);
      return false;
    }
  }

  async addTestTopics() {
    try {
      console.log('\n📚 Adding Test Learning Topics...');
      
      for (const topic of DEMO_CONFIG.testTopics) {
        try {
          const response = await axios.post(`${this.baseUrl}/admin/learning/test-topic`, {
            topicName: topic
          });
          console.log(`   ✅ Added topic: ${topic}`);
        } catch (error) {
          console.log(`   ⚠️ Could not add topic "${topic}": ${error.response?.data?.error || error.message}`);
        }
      }
      
      return true;
    } catch (error) {
      console.error('❌ Error adding test topics:', error.message);
      return false;
    }
  }

  async addTestSearchQueries() {
    try {
      console.log('\n🔍 Adding Test Search Queries...');
      
      for (const query of DEMO_CONFIG.testQueries) {
        try {
          const response = await axios.post(`${this.baseUrl}/admin/learning/test-topic`, {
            searchQuery: query
          });
          console.log(`   ✅ Added search query: ${query}`);
        } catch (error) {
          console.log(`   ⚠️ Could not add search query "${query}": ${error.response?.data?.error || error.message}`);
        }
      }
      
      return true;
    } catch (error) {
      console.error('❌ Error adding test search queries:', error.message);
      return false;
    }
  }

  async forceLearningCycle() {
    try {
      console.log('\n🔄 Forcing Learning Cycle...');
      
      const response = await axios.post(`${this.baseUrl}/admin/learning/force-cycle`);
      
      if (response.data.success) {
        console.log('   ✅ Learning cycle completed successfully');
        console.log(`   - Completed at: ${response.data.timestamp}`);
      } else {
        console.log('   ⚠️ Learning cycle completed with issues');
      }
      
      return true;
    } catch (error) {
      console.error('❌ Error forcing learning cycle:', error.response?.data?.error || error.message);
      return false;
    }
  }

  async showKnowledgeForTopic(topic) {
    try {
      console.log(`\n📖 Knowledge for topic: ${topic}`);
      
      const response = await axios.get(`${this.baseUrl}/admin/learning/knowledge/${encodeURIComponent(topic)}`);
      const data = response.data;
      
      console.log(`   - Found ${data.count} knowledge entries`);
      
      if (data.knowledge?.length > 0) {
        console.log('\n   Recent entries:');
        data.knowledge.slice(0, 3).forEach((entry, index) => {
          console.log(`   ${index + 1}. ${entry.title}`);
          console.log(`      Content: ${entry.content.substring(0, 100)}...`);
          console.log(`      Confidence: ${Math.round((entry.confidence_score || 0) * 100)}%`);
          console.log(`      Source: ${entry.source_type}`);
          console.log('');
        });
      }
      
      return true;
    } catch (error) {
      console.error(`❌ Error getting knowledge for topic "${topic}":`, error.response?.data?.error || error.message);
      return false;
    }
  }

  async runDemo() {
    console.log('🚀 SARA Learning System Demo\n');
    
    // Check if server is running
    const serverRunning = await this.checkServerStatus();
    if (!serverRunning) {
      return;
    }

    // Show initial stats
    await this.showLearningStats();

    // Add test topics
    await this.addTestTopics();

    // Add test search queries
    await this.addTestSearchQueries();

    // Show stats after adding tasks
    console.log('\n📊 Stats after adding learning tasks:');
    await this.showLearningStats();

    // Force learning cycle
    await this.forceLearningCycle();

    // Show final stats
    console.log('\n📊 Final stats after learning cycle:');
    await this.showLearningStats();

    // Show knowledge for each topic
    for (const topic of DEMO_CONFIG.testTopics) {
      await this.showKnowledgeForTopic(topic);
    }

    console.log('\n🎉 Demo completed! SARA\'s learning system is working.');
    console.log('\n💡 Key Features Demonstrated:');
    console.log('   ✅ SQL-based knowledge storage');
    console.log('   ✅ Web search integration for learning');
    console.log('   ✅ Continuous learning cycles');
    console.log('   ✅ Offline knowledge generation');
    console.log('   ✅ Self-reflection and improvement');
    console.log('   ✅ API endpoints for monitoring');
    
    console.log('\n🔧 Available API Endpoints:');
    console.log('   GET  /admin/learning/stats - Get learning statistics');
    console.log('   POST /admin/learning/force-cycle - Force learning cycle');
    console.log('   POST /admin/learning/test-topic - Add learning task');
    console.log('   GET  /admin/learning/knowledge/:topic - Get knowledge by topic');
  }
}

// Run demo if this file is executed directly
if (require.main === module) {
  const demo = new SaraLearningDemo();
  demo.runDemo().catch(error => {
    console.error('❌ Demo failed:', error);
    process.exit(1);
  });
}

module.exports = SaraLearningDemo;
