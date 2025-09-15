## Specific feedback
1. Frontend
  - Incorporate Fact Find, adaptively (e.g. sole trader vs employee)
    - **LM**: this will replace Fact Find
  - Change order, so some info can be filled automatically e.g. from passport
  - Declarations
    - What do we want to show here:
      - Options - abridged, full, AI, links?
    - **LM**
      - the less a user has to look at the better
      - declarations at the end
      - need to be careful
  - Deposit evidence?
    - What do we need here, given we're sending them to Illion?
    - **Me**: See Illion output
    - **LM**: will arrive almost instantaneously
  - Other assets **LM**
    - may want to consider free text
    - possibly change format so it's more of a table
  - Pre-approval (sales pack) **LM**
2. AI assistant
  - Break fieldsets into selected sections, with further explanation
  - If user clicks on navbar this overrules selection
  - Also navbar should light up on scroll, rather than brackets in assistant (also on click in section)
  - Validate identification details. Possibly allow editing
  - Validate payslips (explain where wrong if wrong, else tick)
3. Backend components
  - AI input fields
  - database / storage
4. Containerise the app(s)
5. Save + submit button
  - On save write to DB / storage
  - On submission have a summary page for confirmation
<br><br><br>
---
<br><br>
- Stream AI content?
- Speech feature?


## General feedback
 - Third party data
  - need to give access to velocity / rpnz to get property values
  - should we sign something up with data gatherers e.g. velocity / accura?
  - similarly for credit checks
 - customise the form, i.e. adaptive
 - Fact Find hosted by aggregator group - we should redevelop

# Post Phase1
Chatbot:
  It would be good if you could just hit enter as well as clicking on ask
  Device optimisation, on my laptop, I could not see the bottom of a response to what will this cost me?
App:
  I take it that it is not supposed to currently be updating as each section is completed
  Your Home Section:  
  You can put when you moved in.  Good to be able to use how long as well?  
  This could maybe then feed into the address history section
  Also, some double up with your home and the address history.  Do you currently live here ? In the later is already answered
  Add a Job
  Employment Nature should be self-employed nature
  Move Job Basis up to under Job type
  Add a liability section
  Repayments - no frequency mentioned.  Default this to monthly
  Income Section
  The salary/wages income type doesn't seem necessary
  Expenses section
  The loans liabilities section at the bottom doesn't allow any input?  Should this pull through from the liability section
  Preferences
  Not sure about listing all the lenders under preferences as many are not main stream and clients would not know them. Could it also be displayed in multiple columns vs one long one?