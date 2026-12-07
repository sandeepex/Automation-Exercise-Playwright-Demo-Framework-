# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\HomeTest.spec.ts >> Automation Exercise - Home Page Test Suite >> TC13 - Verify Navigation to Login Page
- Location: tests\UI\HomeTest.spec.ts:134:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: /Signup or Login/i })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link " Home" [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link " Products" [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link " Cart" [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link " Signup / Login" [ref=e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=e24]: 
            - text: Signup / Login
        - listitem [ref=e25]:
          - link " Test Cases" [ref=e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e27]: 
            - text: Test Cases
        - listitem [ref=e28]:
          - link " API Testing" [ref=e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e30]: 
            - text: API Testing
        - listitem [ref=e31]:
          - link " Video Tutorials" [ref=e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e33]: 
            - text: Video Tutorials
        - listitem [ref=e34]:
          - link " Contact us" [ref=e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e36]: 
            - text: Contact us
  - generic [ref=e41]:
    - list [ref=e42]:
      - listitem [ref=e43] [cursor=pointer]
      - listitem [ref=e44] [cursor=pointer]
      - listitem [ref=e45] [cursor=pointer]
    - generic [ref=e46]:
      - generic:
        - generic [ref=e47]:
          - heading "AutomationExercise" [level=1] [ref=e48]
          - heading "Full-Fledged practice website for Automation Engineers" [level=2] [ref=e49]
          - paragraph [ref=e50]: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
          - link [ref=e51] [cursor=pointer]:
            - /url: /test_cases
            - button "Test Cases" [ref=e52]
          - link [ref=e53] [cursor=pointer]:
            - /url: /api_list
            - button "APIs list for practice" [ref=e54]
        - img "demo website for practice" [ref=e56]
    - link "" [ref=e57] [cursor=pointer]:
      - /url: "#slider-carousel"
    - link "" [ref=e59] [cursor=pointer]:
      - /url: "#slider-carousel"
  - generic [ref=e63]:
    - generic [ref=e65]:
      - heading "Category" [level=2] [ref=e66]
      - generic [ref=e67]:
        - heading [level=4] [ref=e70]:
          - link " Women" [ref=e71] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e72]: 
            - text: Women
        - heading [level=4] [ref=e76]:
          - link " Men" [ref=e77] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e78]: 
            - text: Men
        - heading [level=4] [ref=e82]:
          - link " Kids" [ref=e83] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e84]: 
            - text: Kids
      - insertion [ref=e87]:
        - generic [ref=e90]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e92]: Discover more
          - link "Automation skills training" [ref=e93] [cursor=pointer]
          - link "Beginner automation tutorials" [ref=e98] [cursor=pointer]
          - link "Advanced automation courses" [ref=e103] [cursor=pointer]
          - link "Test automation tools" [ref=e108] [cursor=pointer]
          - link "Automation practice platform" [ref=e113] [cursor=pointer]
          - link "Software testing services" [ref=e118] [cursor=pointer]
          - link "Source Robotics" [ref=e123] [cursor=pointer]
          - link "QA engineer training" [ref=e128] [cursor=pointer]
      - generic [ref=e133]:
        - heading "Brands" [level=2] [ref=e134]
        - list [ref=e136]:
          - listitem [ref=e137]:
            - link "(6) Polo" [ref=e138] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e139]: (6)
              - text: Polo
          - listitem [ref=e140]:
            - link "(5) H&M" [ref=e141] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e142]: (5)
              - text: H&M
          - listitem [ref=e143]:
            - link "(5) Madame" [ref=e144] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e145]: (5)
              - text: Madame
          - listitem [ref=e146]:
            - link "(3) Mast & Harbour" [ref=e147] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e148]: (3)
              - text: Mast & Harbour
          - listitem [ref=e149]:
            - link "(4) Babyhug" [ref=e150] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e151]: (4)
              - text: Babyhug
          - listitem [ref=e152]:
            - link "(3) Allen Solly Junior" [ref=e153] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e154]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e155]:
            - link "(3) Kookie Kids" [ref=e156] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e157]: (3)
              - text: Kookie Kids
          - listitem [ref=e158]:
            - link "(5) Biba" [ref=e159] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e160]: (5)
              - text: Biba
    - generic [ref=e161]:
      - generic [ref=e162]:
        - heading "Features Items" [level=2] [ref=e163]
        - generic [ref=e165]:
          - generic [ref=e166]:
            - generic [ref=e167]:
              - img "ecommerce website products" [ref=e168]
              - heading "Rs. 500" [level=2] [ref=e169]
              - paragraph [ref=e170]: Blue Top
              - generic [ref=e171] [cursor=pointer]:
                - generic [ref=e172]: 
                - text: Add to cart
            - generic [ref=e173]:
              - heading "Rs. 500" [level=2] [ref=e174]
              - paragraph [ref=e175]: Blue Top
              - generic [ref=e176] [cursor=pointer]:
                - generic [ref=e177]: 
                - text: Add to cart
          - list [ref=e179]:
            - listitem [ref=e180]:
              - link " View Product" [ref=e181] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e182]: 
                - text: View Product
        - generic [ref=e184]:
          - generic [ref=e185]:
            - generic [ref=e186]:
              - img "ecommerce website products" [ref=e187]
              - heading "Rs. 400" [level=2] [ref=e188]
              - paragraph [ref=e189]:
                - text: Men
                - link "Tshirt" [ref=e190] [cursor=pointer]:
                  - /url: "#"
                - link "T-Shirts" [ref=e193] [cursor=pointer]
              - generic [ref=e197] [cursor=pointer]:
                - generic [ref=e198]: 
                - text: Add to cart
            - generic [ref=e199]:
              - heading "Rs. 400" [level=2] [ref=e200]
              - paragraph [ref=e201]: Men Tshirt
              - generic [ref=e202] [cursor=pointer]:
                - generic [ref=e203]: 
                - text: Add to cart
          - list [ref=e205]:
            - listitem [ref=e206]:
              - link " View Product" [ref=e207] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e208]: 
                - text: View Product
        - generic [ref=e210]:
          - generic [ref=e211]:
            - generic [ref=e212]:
              - img "ecommerce website products" [ref=e213]
              - heading "Rs. 1000" [level=2] [ref=e214]
              - paragraph [ref=e215]: Sleeveless Dress
              - generic [ref=e216] [cursor=pointer]:
                - generic [ref=e217]: 
                - text: Add to cart
            - generic [ref=e218]:
              - heading "Rs. 1000" [level=2] [ref=e219]
              - paragraph [ref=e220]: Sleeveless Dress
              - generic [ref=e221] [cursor=pointer]:
                - generic [ref=e222]: 
                - text: Add to cart
          - list [ref=e224]:
            - listitem [ref=e225]:
              - link " View Product" [ref=e226] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e227]: 
                - text: View Product
        - generic [ref=e229]:
          - generic [ref=e230]:
            - generic [ref=e231]:
              - img "ecommerce website products" [ref=e232]
              - heading "Rs. 1500" [level=2] [ref=e233]
              - paragraph [ref=e234]: Stylish Dress
              - generic [ref=e235] [cursor=pointer]:
                - generic [ref=e236]: 
                - text: Add to cart
            - generic [ref=e237]:
              - heading "Rs. 1500" [level=2] [ref=e238]
              - paragraph [ref=e239]: Stylish Dress
              - generic [ref=e240] [cursor=pointer]:
                - generic [ref=e241]: 
                - text: Add to cart
          - list [ref=e243]:
            - listitem [ref=e244]:
              - link " View Product" [ref=e245] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e246]: 
                - text: View Product
        - generic [ref=e248]:
          - generic [ref=e249]:
            - generic [ref=e250]:
              - img "ecommerce website products" [ref=e251]
              - heading "Rs. 600" [level=2] [ref=e252]
              - paragraph [ref=e253]: Winter Top
              - generic [ref=e254] [cursor=pointer]:
                - generic [ref=e255]: 
                - text: Add to cart
            - generic [ref=e256]:
              - heading "Rs. 600" [level=2] [ref=e257]
              - paragraph [ref=e258]: Winter Top
              - generic [ref=e259] [cursor=pointer]:
                - generic [ref=e260]: 
                - text: Add to cart
          - list [ref=e262]:
            - listitem [ref=e263]:
              - link " View Product" [ref=e264] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e265]: 
                - text: View Product
        - generic [ref=e267]:
          - generic [ref=e268]:
            - generic [ref=e269]:
              - img "ecommerce website products" [ref=e270]
              - heading "Rs. 400" [level=2] [ref=e271]
              - paragraph [ref=e272]: Summer White Top
              - generic [ref=e273] [cursor=pointer]:
                - generic [ref=e274]: 
                - text: Add to cart
            - generic [ref=e275]:
              - heading "Rs. 400" [level=2] [ref=e276]
              - paragraph [ref=e277]: Summer White Top
              - generic [ref=e278] [cursor=pointer]:
                - generic [ref=e279]: 
                - text: Add to cart
          - list [ref=e281]:
            - listitem [ref=e282]:
              - link " View Product" [ref=e283] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e284]: 
                - text: View Product
        - generic [ref=e286]:
          - generic [ref=e287]:
            - generic [ref=e288]:
              - img "ecommerce website products" [ref=e289]
              - heading "Rs. 1000" [level=2] [ref=e290]
              - paragraph [ref=e291]: Madame Top For Women
              - generic [ref=e292] [cursor=pointer]:
                - generic [ref=e293]: 
                - text: Add to cart
            - generic [ref=e294]:
              - heading "Rs. 1000" [level=2] [ref=e295]
              - paragraph [ref=e296]: Madame Top For Women
              - generic [ref=e297] [cursor=pointer]:
                - generic [ref=e298]: 
                - text: Add to cart
          - list [ref=e300]:
            - listitem [ref=e301]:
              - link " View Product" [ref=e302] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e303]: 
                - text: View Product
        - generic [ref=e305]:
          - generic [ref=e306]:
            - generic [ref=e307]:
              - img "ecommerce website products" [ref=e308]
              - heading "Rs. 700" [level=2] [ref=e309]
              - paragraph [ref=e310]: Fancy Green Top
              - generic [ref=e311] [cursor=pointer]:
                - generic [ref=e312]: 
                - text: Add to cart
            - generic [ref=e313]:
              - heading "Rs. 700" [level=2] [ref=e314]
              - paragraph [ref=e315]: Fancy Green Top
              - generic [ref=e316] [cursor=pointer]:
                - generic [ref=e317]: 
                - text: Add to cart
          - list [ref=e319]:
            - listitem [ref=e320]:
              - link " View Product" [ref=e321] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e322]: 
                - text: View Product
        - generic [ref=e324]:
          - generic [ref=e325]:
            - generic [ref=e326]:
              - img "ecommerce website products" [ref=e327]
              - heading "Rs. 499" [level=2] [ref=e328]
              - paragraph [ref=e329]: Sleeves Printed Top - White
              - generic [ref=e330] [cursor=pointer]:
                - generic [ref=e331]: 
                - text: Add to cart
            - generic [ref=e332]:
              - heading "Rs. 499" [level=2] [ref=e333]
              - paragraph [ref=e334]: Sleeves Printed Top - White
              - generic [ref=e335] [cursor=pointer]:
                - generic [ref=e336]: 
                - text: Add to cart
          - list [ref=e338]:
            - listitem [ref=e339]:
              - link " View Product" [ref=e340] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e341]: 
                - text: View Product
        - generic [ref=e343]:
          - generic [ref=e344]:
            - generic [ref=e345]:
              - img "ecommerce website products" [ref=e346]
              - heading "Rs. 359" [level=2] [ref=e347]
              - paragraph [ref=e348]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e349] [cursor=pointer]:
                - generic [ref=e350]: 
                - text: Add to cart
            - generic [ref=e351]:
              - heading "Rs. 359" [level=2] [ref=e352]
              - paragraph [ref=e353]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e354] [cursor=pointer]:
                - generic [ref=e355]: 
                - text: Add to cart
          - list [ref=e357]:
            - listitem [ref=e358]:
              - link " View Product" [ref=e359] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e360]: 
                - text: View Product
        - generic [ref=e362]:
          - generic [ref=e363]:
            - generic [ref=e364]:
              - img "ecommerce website products" [ref=e365]
              - heading "Rs. 278" [level=2] [ref=e366]
              - paragraph [ref=e367]: Frozen Tops For Kids
              - generic [ref=e368] [cursor=pointer]:
                - generic [ref=e369]: 
                - text: Add to cart
            - generic [ref=e370]:
              - heading "Rs. 278" [level=2] [ref=e371]
              - paragraph [ref=e372]: Frozen Tops For Kids
              - generic [ref=e373] [cursor=pointer]:
                - generic [ref=e374]: 
                - text: Add to cart
          - list [ref=e376]:
            - listitem [ref=e377]:
              - link " View Product" [ref=e378] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e379]: 
                - text: View Product
        - generic [ref=e381]:
          - generic [ref=e382]:
            - generic [ref=e383]:
              - img "ecommerce website products" [ref=e384]
              - heading "Rs. 679" [level=2] [ref=e385]
              - paragraph [ref=e386]: Full Sleeves Top Cherry - Pink
              - generic [ref=e387] [cursor=pointer]:
                - generic [ref=e388]: 
                - text: Add to cart
            - generic [ref=e389]:
              - heading "Rs. 679" [level=2] [ref=e390]
              - paragraph [ref=e391]: Full Sleeves Top Cherry - Pink
              - generic [ref=e392] [cursor=pointer]:
                - generic [ref=e393]: 
                - text: Add to cart
          - list [ref=e395]:
            - listitem [ref=e396]:
              - link " View Product" [ref=e397] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e398]: 
                - text: View Product
        - generic [ref=e400]:
          - generic [ref=e401]:
            - generic [ref=e402]:
              - img "ecommerce website products" [ref=e403]
              - heading "Rs. 315" [level=2] [ref=e404]
              - paragraph [ref=e405]: Printed Off Shoulder Top - White
              - generic [ref=e406] [cursor=pointer]:
                - generic [ref=e407]: 
                - text: Add to cart
            - generic [ref=e408]:
              - heading "Rs. 315" [level=2] [ref=e409]
              - paragraph [ref=e410]: Printed Off Shoulder Top - White
              - generic [ref=e411] [cursor=pointer]:
                - generic [ref=e412]: 
                - text: Add to cart
          - list [ref=e414]:
            - listitem [ref=e415]:
              - link " View Product" [ref=e416] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e417]: 
                - text: View Product
        - generic [ref=e419]:
          - generic [ref=e420]:
            - generic [ref=e421]:
              - img "ecommerce website products" [ref=e422]
              - heading "Rs. 478" [level=2] [ref=e423]
              - paragraph [ref=e424]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e425] [cursor=pointer]:
                - generic [ref=e426]: 
                - text: Add to cart
            - generic [ref=e427]:
              - heading "Rs. 478" [level=2] [ref=e428]
              - paragraph [ref=e429]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e430] [cursor=pointer]:
                - generic [ref=e431]: 
                - text: Add to cart
          - list [ref=e433]:
            - listitem [ref=e434]:
              - link " View Product" [ref=e435] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e436]: 
                - text: View Product
        - generic [ref=e438]:
          - generic [ref=e439]:
            - generic [ref=e440]:
              - img "ecommerce website products" [ref=e441]
              - heading "Rs. 1200" [level=2] [ref=e442]
              - paragraph [ref=e443]: Little Girls Mr. Panda Shirt
              - generic [ref=e444] [cursor=pointer]:
                - generic [ref=e445]: 
                - text: Add to cart
            - generic [ref=e446]:
              - heading "Rs. 1200" [level=2] [ref=e447]
              - paragraph [ref=e448]: Little Girls Mr. Panda Shirt
              - generic [ref=e449] [cursor=pointer]:
                - generic [ref=e450]: 
                - text: Add to cart
          - list [ref=e452]:
            - listitem [ref=e453]:
              - link " View Product" [ref=e454] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e455]: 
                - text: View Product
        - generic [ref=e457]:
          - generic [ref=e458]:
            - generic [ref=e459]:
              - img "ecommerce website products" [ref=e460]
              - heading "Rs. 1050" [level=2] [ref=e461]
              - paragraph [ref=e462]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e463] [cursor=pointer]:
                - generic [ref=e464]: 
                - text: Add to cart
            - generic [ref=e465]:
              - heading "Rs. 1050" [level=2] [ref=e466]
              - paragraph [ref=e467]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e468] [cursor=pointer]:
                - generic [ref=e469]: 
                - text: Add to cart
          - list [ref=e471]:
            - listitem [ref=e472]:
              - link " View Product" [ref=e473] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e474]: 
                - text: View Product
        - generic [ref=e476]:
          - generic [ref=e477]:
            - generic [ref=e478]:
              - img "ecommerce website products" [ref=e479]
              - heading "Rs. 1190" [level=2] [ref=e480]
              - paragraph [ref=e481]: Cotton Mull Embroidered Dress
              - generic [ref=e482] [cursor=pointer]:
                - generic [ref=e483]: 
                - text: Add to cart
            - generic [ref=e484]:
              - heading "Rs. 1190" [level=2] [ref=e485]
              - paragraph [ref=e486]: Cotton Mull Embroidered Dress
              - generic [ref=e487] [cursor=pointer]:
                - generic [ref=e488]: 
                - text: Add to cart
          - list [ref=e490]:
            - listitem [ref=e491]:
              - link " View Product" [ref=e492] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e493]: 
                - text: View Product
        - generic [ref=e495]:
          - generic [ref=e496]:
            - generic [ref=e497]:
              - img "ecommerce website products" [ref=e498]
              - heading "Rs. 1530" [level=2] [ref=e499]
              - paragraph [ref=e500]: Blue Cotton Indie Mickey Dress
              - generic [ref=e501] [cursor=pointer]:
                - generic [ref=e502]: 
                - text: Add to cart
            - generic [ref=e503]:
              - heading "Rs. 1530" [level=2] [ref=e504]
              - paragraph [ref=e505]: Blue Cotton Indie Mickey Dress
              - generic [ref=e506] [cursor=pointer]:
                - generic [ref=e507]: 
                - text: Add to cart
          - list [ref=e509]:
            - listitem [ref=e510]:
              - link " View Product" [ref=e511] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e512]: 
                - text: View Product
        - generic [ref=e514]:
          - generic [ref=e515]:
            - generic [ref=e516]:
              - img "ecommerce website products" [ref=e517]
              - heading "Rs. 1600" [level=2] [ref=e518]
              - paragraph [ref=e519]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e520] [cursor=pointer]:
                - generic [ref=e521]: 
                - text: Add to cart
            - generic [ref=e522]:
              - heading "Rs. 1600" [level=2] [ref=e523]
              - paragraph [ref=e524]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e525] [cursor=pointer]:
                - generic [ref=e526]: 
                - text: Add to cart
          - list [ref=e528]:
            - listitem [ref=e529]:
              - link " View Product" [ref=e530] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e531]: 
                - text: View Product
        - generic [ref=e533]:
          - generic [ref=e534]:
            - generic [ref=e535]:
              - img "ecommerce website products" [ref=e536]
              - heading "Rs. 1100" [level=2] [ref=e537]
              - paragraph [ref=e538]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e539] [cursor=pointer]:
                - generic [ref=e540]: 
                - text: Add to cart
            - generic [ref=e541]:
              - heading "Rs. 1100" [level=2] [ref=e542]
              - paragraph [ref=e543]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e544] [cursor=pointer]:
                - generic [ref=e545]: 
                - text: Add to cart
          - list [ref=e547]:
            - listitem [ref=e548]:
              - link " View Product" [ref=e549] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e550]: 
                - text: View Product
        - generic [ref=e552]:
          - generic [ref=e553]:
            - generic [ref=e554]:
              - img "ecommerce website products" [ref=e555]
              - heading "Rs. 849" [level=2] [ref=e556]
              - paragraph [ref=e557]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e558] [cursor=pointer]:
                - generic [ref=e559]: 
                - text: Add to cart
            - generic [ref=e560]:
              - heading "Rs. 849" [level=2] [ref=e561]
              - paragraph [ref=e562]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e563] [cursor=pointer]:
                - generic [ref=e564]: 
                - text: Add to cart
          - list [ref=e566]:
            - listitem [ref=e567]:
              - link " View Product" [ref=e568] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e569]: 
                - text: View Product
        - generic [ref=e571]:
          - generic [ref=e572]:
            - generic [ref=e573]:
              - img "ecommerce website products" [ref=e574]
              - heading "Rs. 1299" [level=2] [ref=e575]
              - paragraph [ref=e576]:
                - text: Pure Cotton V-Neck
                - link "T-Shirt" [ref=e577] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e580] [cursor=pointer]:
                - generic [ref=e581]: 
                - text: Add to cart
            - generic [ref=e582]:
              - heading "Rs. 1299" [level=2] [ref=e583]
              - paragraph [ref=e584]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e585] [cursor=pointer]:
                - generic [ref=e586]: 
                - text: Add to cart
          - list [ref=e588]:
            - listitem [ref=e589]:
              - link " View Product" [ref=e590] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e591]: 
                - text: View Product
        - generic [ref=e593]:
          - generic [ref=e594]:
            - generic [ref=e595]:
              - img "ecommerce website products" [ref=e596]
              - heading "Rs. 1000" [level=2] [ref=e597]
              - paragraph [ref=e598]: Green Side Placket Detail T-Shirt
              - generic [ref=e599] [cursor=pointer]:
                - generic [ref=e600]: 
                - text: Add to cart
            - generic [ref=e601]:
              - heading "Rs. 1000" [level=2] [ref=e602]
              - paragraph [ref=e603]: Green Side Placket Detail T-Shirt
              - generic [ref=e604] [cursor=pointer]:
                - generic [ref=e605]: 
                - text: Add to cart
          - list [ref=e607]:
            - listitem [ref=e608]:
              - link " View Product" [ref=e609] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e610]: 
                - text: View Product
        - generic [ref=e612]:
          - generic [ref=e613]:
            - generic [ref=e614]:
              - img "ecommerce website products" [ref=e615]
              - heading "Rs. 1500" [level=2] [ref=e616]
              - paragraph [ref=e617]:
                - text: Premium Polo
                - link "T-Shirts" [ref=e618] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e621] [cursor=pointer]:
                - generic [ref=e622]: 
                - text: Add to cart
            - generic [ref=e623]:
              - heading "Rs. 1500" [level=2] [ref=e624]
              - paragraph [ref=e625]: Premium Polo T-Shirts
              - generic [ref=e626] [cursor=pointer]:
                - generic [ref=e627]: 
                - text: Add to cart
          - list [ref=e629]:
            - listitem [ref=e630]:
              - link " View Product" [ref=e631] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e632]: 
                - text: View Product
        - generic [ref=e634]:
          - generic [ref=e635]:
            - generic [ref=e636]:
              - img "ecommerce website products" [ref=e637]
              - heading "Rs. 850" [level=2] [ref=e638]
              - paragraph [ref=e639]: Pure Cotton Neon Green Tshirt
              - generic [ref=e640] [cursor=pointer]:
                - generic [ref=e641]: 
                - text: Add to cart
            - generic [ref=e642]:
              - heading "Rs. 850" [level=2] [ref=e643]
              - paragraph [ref=e644]: Pure Cotton Neon Green Tshirt
              - generic [ref=e645] [cursor=pointer]:
                - generic [ref=e646]: 
                - text: Add to cart
          - list [ref=e648]:
            - listitem [ref=e649]:
              - link " View Product" [ref=e650] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e651]: 
                - text: View Product
        - generic [ref=e653]:
          - generic [ref=e654]:
            - generic [ref=e655]:
              - img "ecommerce website products" [ref=e656]
              - heading "Rs. 799" [level=2] [ref=e657]
              - paragraph [ref=e658]: Soft Stretch Jeans
              - generic [ref=e659] [cursor=pointer]:
                - generic [ref=e660]: 
                - text: Add to cart
            - generic [ref=e661]:
              - heading "Rs. 799" [level=2] [ref=e662]
              - paragraph [ref=e663]: Soft Stretch Jeans
              - generic [ref=e664] [cursor=pointer]:
                - generic [ref=e665]: 
                - text: Add to cart
          - list [ref=e667]:
            - listitem [ref=e668]:
              - link " View Product" [ref=e669] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e670]: 
                - text: View Product
        - generic [ref=e672]:
          - generic [ref=e673]:
            - generic [ref=e674]:
              - img "ecommerce website products" [ref=e675]
              - heading "Rs. 1200" [level=2] [ref=e676]
              - paragraph [ref=e677]: Regular Fit Straight Jeans
              - generic [ref=e678] [cursor=pointer]:
                - generic [ref=e679]: 
                - text: Add to cart
            - generic [ref=e680]:
              - heading "Rs. 1200" [level=2] [ref=e681]
              - paragraph [ref=e682]: Regular Fit Straight Jeans
              - generic [ref=e683] [cursor=pointer]:
                - generic [ref=e684]: 
                - text: Add to cart
          - list [ref=e686]:
            - listitem [ref=e687]:
              - link " View Product" [ref=e688] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e689]: 
                - text: View Product
        - generic [ref=e691]:
          - generic [ref=e692]:
            - generic [ref=e693]:
              - img "ecommerce website products" [ref=e694]
              - heading "Rs. 1400" [level=2] [ref=e695]
              - paragraph [ref=e696]: Grunt Blue Slim Fit Jeans
              - generic [ref=e697] [cursor=pointer]:
                - generic [ref=e698]: 
                - text: Add to cart
            - generic [ref=e699]:
              - heading "Rs. 1400" [level=2] [ref=e700]
              - paragraph [ref=e701]: Grunt Blue Slim Fit Jeans
              - generic [ref=e702] [cursor=pointer]:
                - generic [ref=e703]: 
                - text: Add to cart
          - list [ref=e705]:
            - listitem [ref=e706]:
              - link " View Product" [ref=e707] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e708]: 
                - text: View Product
        - generic [ref=e710]:
          - generic [ref=e711]:
            - generic [ref=e712]:
              - img "ecommerce website products" [ref=e713]
              - heading "Rs. 2300" [level=2] [ref=e714]
              - paragraph [ref=e715]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e716] [cursor=pointer]:
                - generic [ref=e717]: 
                - text: Add to cart
            - generic [ref=e718]:
              - heading "Rs. 2300" [level=2] [ref=e719]
              - paragraph [ref=e720]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e721] [cursor=pointer]:
                - generic [ref=e722]: 
                - text: Add to cart
          - list [ref=e724]:
            - listitem [ref=e725]:
              - link " View Product" [ref=e726] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e727]: 
                - text: View Product
        - generic [ref=e729]:
          - generic [ref=e730]:
            - generic [ref=e731]:
              - img "ecommerce website products" [ref=e732]
              - heading "Rs. 3000" [level=2] [ref=e733]
              - paragraph [ref=e734]: Cotton Silk Hand Block Print Saree
              - generic [ref=e735] [cursor=pointer]:
                - generic [ref=e736]: 
                - text: Add to cart
            - generic [ref=e737]:
              - heading "Rs. 3000" [level=2] [ref=e738]
              - paragraph [ref=e739]: Cotton Silk Hand Block Print Saree
              - generic [ref=e740] [cursor=pointer]:
                - generic [ref=e741]: 
                - text: Add to cart
          - list [ref=e743]:
            - listitem [ref=e744]:
              - link " View Product" [ref=e745] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e746]: 
                - text: View Product
        - generic [ref=e748]:
          - generic [ref=e749]:
            - generic [ref=e750]:
              - img "ecommerce website products" [ref=e751]
              - heading "Rs. 3500" [level=2] [ref=e752]
              - paragraph [ref=e753]: Rust Red Linen Saree
              - generic [ref=e754] [cursor=pointer]:
                - generic [ref=e755]: 
                - text: Add to cart
            - generic [ref=e756]:
              - heading "Rs. 3500" [level=2] [ref=e757]
              - paragraph [ref=e758]: Rust Red Linen Saree
              - generic [ref=e759] [cursor=pointer]:
                - generic [ref=e760]: 
                - text: Add to cart
          - list [ref=e762]:
            - listitem [ref=e763]:
              - link " View Product" [ref=e764] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e765]: 
                - text: View Product
        - generic [ref=e767]:
          - generic [ref=e768]:
            - generic [ref=e769]:
              - img "ecommerce website products" [ref=e770]
              - heading "Rs. 5000" [level=2] [ref=e771]
              - paragraph [ref=e772]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e773] [cursor=pointer]:
                - generic [ref=e774]: 
                - text: Add to cart
            - generic [ref=e775]:
              - heading "Rs. 5000" [level=2] [ref=e776]
              - paragraph [ref=e777]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e778] [cursor=pointer]:
                - generic [ref=e779]: 
                - text: Add to cart
          - list [ref=e781]:
            - listitem [ref=e782]:
              - link " View Product" [ref=e783] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e784]: 
                - text: View Product
        - generic [ref=e786]:
          - generic [ref=e787]:
            - generic [ref=e788]:
              - img "ecommerce website products" [ref=e789]
              - heading "Rs. 1400" [level=2] [ref=e790]
              - paragraph [ref=e791]: Lace Top For Women
              - generic [ref=e792] [cursor=pointer]:
                - generic [ref=e793]: 
                - text: Add to cart
            - generic [ref=e794]:
              - heading "Rs. 1400" [level=2] [ref=e795]
              - paragraph [ref=e796]: Lace Top For Women
              - generic [ref=e797] [cursor=pointer]:
                - generic [ref=e798]: 
                - text: Add to cart
          - list [ref=e800]:
            - listitem [ref=e801]:
              - link " View Product" [ref=e802] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e803]: 
                - text: View Product
        - generic [ref=e805]:
          - generic [ref=e806]:
            - generic [ref=e807]:
              - img "ecommerce website products" [ref=e808]
              - heading "Rs. 1389" [level=2] [ref=e809]
              - paragraph [ref=e810]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e811] [cursor=pointer]:
                - generic [ref=e812]: 
                - text: Add to cart
            - generic [ref=e813]:
              - heading "Rs. 1389" [level=2] [ref=e814]
              - paragraph [ref=e815]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e816] [cursor=pointer]:
                - generic [ref=e817]: 
                - text: Add to cart
          - list [ref=e819]:
            - listitem [ref=e820]:
              - link " View Product" [ref=e821] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e822]: 
                - text: View Product
      - generic [ref=e823]:
        - heading "recommended items" [level=2] [ref=e824]
        - generic [ref=e825]:
          - generic [ref=e826]:
            - generic:
              - generic [ref=e830]:
                - img "ecommerce website products" [ref=e831]
                - heading "Rs. 500" [level=2] [ref=e832]
                - paragraph [ref=e833]: Blue Top
                - generic [ref=e834] [cursor=pointer]:
                  - generic [ref=e835]: 
                  - text: Add to cart
              - generic [ref=e839]:
                - img "ecommerce website products" [ref=e840]
                - heading "Rs. 400" [level=2] [ref=e841]
                - paragraph [ref=e842]: Men Tshirt
                - generic [ref=e843] [cursor=pointer]:
                  - generic [ref=e844]: 
                  - text: Add to cart
              - generic [ref=e848]:
                - img "ecommerce website products" [ref=e849]
                - heading "Rs. 1000" [level=2] [ref=e850]
                - paragraph [ref=e851]: Rs. 1000
                - generic [ref=e852] [cursor=pointer]:
                  - generic [ref=e853]: 
                  - text: Add to cart
            - text:   
          - link "" [ref=e854] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
          - link "" [ref=e856] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
  - insertion [ref=e859]
  - contentinfo [ref=e861]:
    - generic [ref=e866]:
      - heading "Subscription" [level=2] [ref=e867]
      - generic [ref=e868]:
        - textbox "Your email address" [ref=e869]
        - button "" [ref=e870] [cursor=pointer]
        - paragraph [ref=e872]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e876]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | import { Logger } from '../utils/Logger';
  3   | 
  4   | export class BasePage {
  5   |    protected readonly page: Page;
  6   | 
  7   |     constructor(page: Page) {
  8   |         this.page = page;
  9   |     }   
  10  | 
  11  | //============== This Method use for Navigate to URL ==============//
  12  | async goto(url: string): Promise<void> {
  13  |     try {
  14  |         Logger.info(`Navigating to '${url}'`);
  15  | 
  16  |         await this.page.goto(url, {
  17  |             waitUntil: 'domcontentloaded',
  18  |         });
  19  | 
  20  |         Logger.success(`Successfully navigated to '${url}'`);
  21  |     } catch (error) {
  22  |         const message = error instanceof Error ? error.message : String(error);
  23  |         Logger.error(`Failed to navigate to '${url}'. ${message}`);
  24  |         throw error;
  25  |     }
  26  | }
  27  | 
  28  | //============== This Method use for Click ==============//
  29  | async click(locator: Locator, elementName: string): Promise<void> {
  30  |     try {
  31  |         Logger.info(`Clicking on '${elementName}'`);
  32  | 
> 33  |         await locator.click();
      |                       ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
  34  | 
  35  |         Logger.success(`Successfully clicked on '${elementName}'`);
  36  |     } catch (error) {
  37  |          const message = error instanceof Error ? error.message : String(error);
  38  |          Logger.error(`Failed to click on '${elementName}'. ${message}`);
  39  |          throw error;
  40  |         
  41  |     }
  42  | }
  43  | 
  44  | //============== This Method use for Double Click ==============//
  45  | async doubleClick(locator: Locator, elementName: string): Promise<void> {
  46  |     try {
  47  |         Logger.info(`Double clicking on '${elementName}'`);
  48  | 
  49  |         await locator.dblclick();
  50  | 
  51  |         Logger.success(`Successfully double clicked on '${elementName}'`);
  52  |     } catch (error) {
  53  |     const message = error instanceof Error ? error.message : String(error);
  54  |     Logger.error(`Failed to double click on '${elementName}'. ${message}`);
  55  |     throw error;
  56  |     }
  57  | }
  58  | 
  59  | //============== This Method use for Right Click ==============//
  60  | async rightClick(locator: Locator, elementName: string): Promise<void> {
  61  |     try {
  62  |         Logger.info(`Right clicking on '${elementName}'`);
  63  | 
  64  |         await locator.click({ button: 'right' });
  65  | 
  66  |         Logger.success(`Successfully right clicked on '${elementName}'`);
  67  |     } catch (error) {
  68  |          const message = error instanceof Error ? error.message : String(error);
  69  |          Logger.error(`Failed to right click on '${elementName}'. ${message}`);
  70  |           throw error;
  71  |     }
  72  | }
  73  | 
  74  | //============== This Method use for Hover ==============//
  75  | async hover(locator: Locator, elementName: string): Promise<void> {
  76  |     try {
  77  |         Logger.info(`Hovering over '${elementName}'`);
  78  | 
  79  |         await locator.hover();
  80  | 
  81  |         Logger.success(`Successfully hovered over '${elementName}'`);
  82  |     } catch (error) {
  83  |        const message = error instanceof Error ? error.message : String(error);
  84  |        Logger.error(`Failed to hover on '${elementName}'. ${message}`);
  85  |        throw error;
  86  |     }
  87  | }
  88  | 
  89  | //============== This Method use for Fill Text ==============//
  90  | async fill(locator: Locator, text: string, elementName: string): Promise<void> {
  91  |     try {
  92  |         Logger.info(`Entering text into '${elementName}'`);
  93  | 
  94  |         await locator.fill(text);
  95  | 
  96  |         Logger.success(`Successfully entered text into '${elementName}'`);
  97  |     } catch (error) {
  98  |         const message = error instanceof Error ? error.message : String(error);
  99  |         Logger.error(`Failed to enter text into '${elementName}'. ${message}`);
  100 |         throw error;
  101 |     }
  102 | }
  103 | 
  104 | //============== This Method use for Clear Text ==============//
  105 | async clear(locator: Locator, elementName: string): Promise<void> {
  106 |     try {
  107 |         Logger.info(`Clearing text from '${elementName}'`);
  108 | 
  109 |         await locator.fill('');
  110 | 
  111 |         Logger.success(`Successfully cleared '${elementName}'`);
  112 |     } catch (error) {
  113 |          const message = error instanceof Error ? error.message : String(error);
  114 |          Logger.error(`Failed to clear '${elementName}'. ${message}`);
  115 |          throw error;
  116 |     }
  117 | }
  118 | 
  119 | //============== This Method use for Press Key ==============//
  120 | async pressKey(locator: Locator, key: string, elementName: string): Promise<void> {
  121 |     try {
  122 |         Logger.info(`Pressing '${key}' on '${elementName}'`);
  123 | 
  124 |         await locator.press(key);
  125 | 
  126 |         Logger.success(`Successfully pressed '${key}' on '${elementName}'`);
  127 |     } catch (error) {
  128 |         const message = error instanceof Error ? error.message : String(error);
  129 |         Logger.error(`Failed to press '${key}' on '${elementName}'. ${message}`);
  130 |         throw error;
  131 |     }
  132 | }
  133 | 
```