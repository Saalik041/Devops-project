pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                sh 'echo Running application tests...'
            }
        }
         stage('Docker Build') {
            steps {
                sh 'docker build -t saalik123/devops-project:v1 .'
            }
        }
    }
}
