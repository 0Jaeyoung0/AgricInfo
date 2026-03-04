<p align='center'>
    <img src="https://capsule-render.vercel.app/api?type=waving&color=B4DCB3&height=300&section=header&text=Agric%20Info&fontSize=90&animation=fadeIn&fontAlignY=38&desc=Software%20Engineering%20Project&descAlignY=51&descAlign=62&stroke=D5DAD5&strokeWidth=0.1"/>
</p>

## ⚙️Tech 
 
<div>
<img src="https://img.shields.io/badge/javascript-F7DF1E?style=flat&logo=Javascript&logoColor=black">
	<img src="https://img.shields.io/badge/react-61DAFB?style=flat&logo=React&logoColor=black">
	<img src="https://img.shields.io/badge/python-3776AB?style=flat&logo=Python&logoColor=white">
	<img src="https://img.shields.io/badge/mariaDB-003545?style=flat&logo=MariaDB&logoColor=white"> 
</div>
	
## 🚩 Project

### 📍 Overview 
> Subject : Software Engineering (Univ Team Project.)
>
> 농산물 정보 전달 및 가격 예측 웹사이트으로 농산물 정보를 분석하고 시각화하는 웹 애플리케이션 사용자는 다양한 데이터를 검색 가능 분석 결과를 제공하는 웹 사이트
<p name = "Video", align="center">
<img src="https://github.com/user-attachments/assets/28f530ed-f57e-4db8-86d0-7dcd4f1866f9" >
</p>


### 📌Function


**1. 페이지 설명**
- 위치: 각 페이지 상단
- 내용: 페이지별 기능과 사용법에 대한 간략한 설명을 제공합니다.



**2. 네비게이션 바**
- 위치: 모든 페이지 상단
- 구성 요소:
  1. 홈 (Home): 메인 화면으로 이동합니다.
  2. 상세 검색 (Settlement Price): 특정 조건으로 데이터를 검색합니다.
  3. 실시간 AI 가격 예측 (ModelLSTM): 농산물 가격을 예측합니다.
  4. 과거 경락 데이터 (Past Transaction Trend): 과거 데이터를 월별 및 연도별로 분석합니다.



**3. 상세 검색**
- 설명: 특정 부류, 품목, 품종, 날짜를 선택하여 데이터를 검색하고 차트로 확인합니다.
- 사용법:
  1. 부류, 품목, 품종을 선택합니다.
  2. 날짜를 설정합니다.
  3. 검색 버튼을 클릭합니다.
- 주요 특징:
  1. 데이터가 없으면 "데이터가 없습니다"라는 메시지가 표시됩니다.
  2. 검색 중에는 로딩 애니메이션이 표시됩니다.
- 데이터 표시: 규격별 판매 데이터, 등급 및 날짜별 데이터, 출하지역별 데이터



**4. 실시간 AI 가격 예측**
- 설명: LSTM, Linear Regression 등 4가지 AI 모델을 사용하여 가격을 예측합니다.
- 사용법
  1. 실시간 AI 가격 예측 페이지로 이동합니다.
  2. 예측 버튼을 클릭합니다.
  3. 예측 결과가 차트와 표로 표시됩니다.

 
     
**5. 뉴스**
- 설명: 농업 관련 최신 뉴스를 확인할 수 있습니다.
- 사용법
  1. 뉴스 페이지로 이동합니다.
  2. 농민신문과 농어촌 알리미에서 제공하는 뉴스를 확인합니다.
  3. 뉴스는 슬라이더로 스크롤 가능합니다.



**6. 과거 경락 데이터**
- 설명: 과거 데이터를 기반으로 월별 또는 연도별 트렌드를 분석합니다.
- 사용법
  1. 부류, 품목, 품종을 선택합니다.
  2. 월별/연도별 보기 설정을 합니다.
  3. 데이터는 차트와 표로 표시됩니다.
	
## ⚠ Guide

**Frontend Installation Library**

	npm install @emotion/react @emotion/styled @mui/material @testing-library/jest-dom @testing-library/react @testing-library/user-event body-parser chart.js chartjs-plugin-zoom csv-parse echarts echarts-for-react express fast-csv mariadb mysql react react-chartjs-2 react-dom react-icons react-modal react-router-dom react-scripts react-slick react-table slick-carousel styled-components web-vitals

**Backend Installation Library**

	npm install express axios cors mysql
 
**Python Installation Library**
(1) numpy

	pip install numpy

 
(2) PyTorch
- PyTorch는 설치 환경(운영 체제, CUDA 지원 여부 등)에 따라 다름
- PyTorch 공식 사이트에서 환경에 맞는 설치 명령을 확인.

  		pip install torch torchvision torchaudio

(3) pandas

	pip install pandas
(4) scikit-learn

	pip install scikit-learn
 
(5) MySQL Connector
- MySQL 데이터베이스에 연결하려면 mysql-connector-python을 설치
 
		pip install mysql-connector-python




**DB Setting**
1. Python
   - server/python/pricePredict.py 에 들어가 315번째 줄에 Maria DB 정보 입력

2. Javascript
   - server/database/connect/maria.js 에 들어가 3번째 줄에 Maria DB 정보 입력


**Python Setting**
1. server/python/pricePredict.py 에 들어가 381번째 줄의 base_path 경로 변경
2. server/Router/pythonCon.js에 들어가 8번째 줄의 PYTHON_PATH 경로 변경
</p>
 
