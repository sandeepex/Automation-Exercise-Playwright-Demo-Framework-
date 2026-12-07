# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\HomeTest.spec.ts >> Automation Exercise - Home Page Test Suite >> TC14 - Verify Navigation to Test Cases Page
- Location: tests\UI\HomeTest.spec.ts:144:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: /Test Cases/i }) resolved to 2 elements:
    1) <a href="/test_cases">…</a> aka getByRole('link', { name: ' Test Cases' })
    2) <a href="/test_cases" class="test_cases_list">…</a> aka getByRole('link', { name: 'Test Cases', exact: true })

Call log:
  - waiting for getByRole('link', { name: /Test Cases/i })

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
          - link "Automation practice website" [ref=e93] [cursor=pointer]
          - link "Software Testing courses" [ref=e98] [cursor=pointer]
          - link "API Testing tutorials" [ref=e103] [cursor=pointer]
          - link "API design tools" [ref=e108] [cursor=pointer]
          - link "QA Engineer training" [ref=e113] [cursor=pointer]
          - link "Test Case templates" [ref=e118] [cursor=pointer]
          - link "Automation Engineer jobs" [ref=e123] [cursor=pointer]
          - link "Source Robotics" [ref=e128] [cursor=pointer]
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
              - generic [ref=e193] [cursor=pointer]:
                - generic [ref=e194]: 
                - text: Add to cart
            - generic [ref=e195]:
              - heading "Rs. 400" [level=2] [ref=e196]
              - paragraph [ref=e197]: Men Tshirt
              - generic [ref=e198] [cursor=pointer]:
                - generic [ref=e199]: 
                - text: Add to cart
          - list [ref=e201]:
            - listitem [ref=e202]:
              - link " View Product" [ref=e203] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e204]: 
                - text: View Product
        - generic [ref=e206]:
          - generic [ref=e207]:
            - generic [ref=e208]:
              - img "ecommerce website products" [ref=e209]
              - heading "Rs. 1000" [level=2] [ref=e210]
              - paragraph [ref=e211]:
                - text: Sleeveless Dress
                - link "Dress designs" [ref=e212] [cursor=pointer]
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
              - img "ecommerce website products"
              - heading "Rs. 278" [level=2] [ref=e365]
              - paragraph [ref=e366]: Frozen Tops For Kids
              - generic [ref=e367] [cursor=pointer]:
                - generic [ref=e368]: 
                - text: Add to cart
            - generic [ref=e369]:
              - heading "Rs. 278" [level=2] [ref=e370]
              - paragraph [ref=e371]: Frozen Tops For Kids
              - generic [ref=e372] [cursor=pointer]:
                - generic [ref=e373]: 
                - text: Add to cart
          - list [ref=e375]:
            - listitem [ref=e376]:
              - link " View Product" [ref=e377] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e378]: 
                - text: View Product
        - generic [ref=e380]:
          - generic [ref=e381]:
            - generic [ref=e382]:
              - img "ecommerce website products"
              - heading "Rs. 679" [level=2] [ref=e383]
              - paragraph [ref=e384]: Full Sleeves Top Cherry - Pink
              - generic [ref=e385] [cursor=pointer]:
                - generic [ref=e386]: 
                - text: Add to cart
            - generic [ref=e387]:
              - heading "Rs. 679" [level=2] [ref=e388]
              - paragraph [ref=e389]: Full Sleeves Top Cherry - Pink
              - generic [ref=e390] [cursor=pointer]:
                - generic [ref=e391]: 
                - text: Add to cart
          - list [ref=e393]:
            - listitem [ref=e394]:
              - link " View Product" [ref=e395] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e396]: 
                - text: View Product
        - generic [ref=e398]:
          - generic [ref=e399]:
            - generic [ref=e400]:
              - img "ecommerce website products"
              - heading "Rs. 315" [level=2] [ref=e401]
              - paragraph [ref=e402]: Printed Off Shoulder Top - White
              - generic [ref=e403] [cursor=pointer]:
                - generic [ref=e404]: 
                - text: Add to cart
            - generic [ref=e405]:
              - heading "Rs. 315" [level=2] [ref=e406]
              - paragraph [ref=e407]: Printed Off Shoulder Top - White
              - generic [ref=e408] [cursor=pointer]:
                - generic [ref=e409]: 
                - text: Add to cart
          - list [ref=e411]:
            - listitem [ref=e412]:
              - link " View Product" [ref=e413] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e414]: 
                - text: View Product
        - generic [ref=e416]:
          - generic [ref=e417]:
            - generic [ref=e418]:
              - img "ecommerce website products"
              - heading "Rs. 478" [level=2] [ref=e419]
              - paragraph [ref=e420]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e421] [cursor=pointer]:
                - generic [ref=e422]: 
                - text: Add to cart
            - generic [ref=e423]:
              - heading "Rs. 478" [level=2] [ref=e424]
              - paragraph [ref=e425]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e426] [cursor=pointer]:
                - generic [ref=e427]: 
                - text: Add to cart
          - list [ref=e429]:
            - listitem [ref=e430]:
              - link " View Product" [ref=e431] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e432]: 
                - text: View Product
        - generic [ref=e434]:
          - generic [ref=e435]:
            - generic [ref=e436]:
              - img "ecommerce website products"
              - heading "Rs. 1200" [level=2] [ref=e437]
              - paragraph [ref=e438]: Little Girls Mr. Panda Shirt
              - generic [ref=e439] [cursor=pointer]:
                - generic [ref=e440]: 
                - text: Add to cart
            - generic [ref=e441]:
              - heading "Rs. 1200" [level=2] [ref=e442]
              - paragraph [ref=e443]: Little Girls Mr. Panda Shirt
              - generic [ref=e444] [cursor=pointer]:
                - generic [ref=e445]: 
                - text: Add to cart
          - list [ref=e447]:
            - listitem [ref=e448]:
              - link " View Product" [ref=e449] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e450]: 
                - text: View Product
        - generic [ref=e452]:
          - generic [ref=e453]:
            - generic [ref=e454]:
              - img "ecommerce website products"
              - heading "Rs. 1050" [level=2] [ref=e455]
              - paragraph [ref=e456]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e457] [cursor=pointer]:
                - generic [ref=e458]: 
                - text: Add to cart
            - generic [ref=e459]:
              - heading "Rs. 1050" [level=2] [ref=e460]
              - paragraph [ref=e461]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e462] [cursor=pointer]:
                - generic [ref=e463]: 
                - text: Add to cart
          - list [ref=e465]:
            - listitem [ref=e466]:
              - link " View Product" [ref=e467] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e468]: 
                - text: View Product
        - generic [ref=e470]:
          - generic [ref=e471]:
            - generic [ref=e472]:
              - img "ecommerce website products"
              - heading "Rs. 1190" [level=2] [ref=e473]
              - paragraph [ref=e474]: Cotton Mull Embroidered Dress
              - generic [ref=e475] [cursor=pointer]:
                - generic [ref=e476]: 
                - text: Add to cart
            - generic [ref=e477]:
              - heading "Rs. 1190" [level=2] [ref=e478]
              - paragraph [ref=e479]: Cotton Mull Embroidered Dress
              - generic [ref=e480] [cursor=pointer]:
                - generic [ref=e481]: 
                - text: Add to cart
          - list [ref=e483]:
            - listitem [ref=e484]:
              - link " View Product" [ref=e485] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e486]: 
                - text: View Product
        - generic [ref=e488]:
          - generic [ref=e489]:
            - generic [ref=e490]:
              - img "ecommerce website products"
              - heading "Rs. 1530" [level=2] [ref=e491]
              - paragraph [ref=e492]: Blue Cotton Indie Mickey Dress
              - generic [ref=e493] [cursor=pointer]:
                - generic [ref=e494]: 
                - text: Add to cart
            - generic [ref=e495]:
              - heading "Rs. 1530" [level=2] [ref=e496]
              - paragraph [ref=e497]: Blue Cotton Indie Mickey Dress
              - generic [ref=e498] [cursor=pointer]:
                - generic [ref=e499]: 
                - text: Add to cart
          - list [ref=e501]:
            - listitem [ref=e502]:
              - link " View Product" [ref=e503] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e504]: 
                - text: View Product
        - generic [ref=e506]:
          - generic [ref=e507]:
            - generic [ref=e508]:
              - img "ecommerce website products"
              - heading "Rs. 1600" [level=2] [ref=e509]
              - paragraph [ref=e510]:
                - text: Long Maxi Tulle Fancy Dress Up Outfits -Pink
                - link "Dress designs" [ref=e511] [cursor=pointer]
              - generic [ref=e515] [cursor=pointer]:
                - generic [ref=e516]: 
                - text: Add to cart
            - generic [ref=e517]:
              - heading "Rs. 1600" [level=2] [ref=e518]
              - paragraph [ref=e519]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e520] [cursor=pointer]:
                - generic [ref=e521]: 
                - text: Add to cart
          - list [ref=e523]:
            - listitem [ref=e524]:
              - link " View Product" [ref=e525] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e526]: 
                - text: View Product
        - generic [ref=e528]:
          - generic [ref=e529]:
            - generic [ref=e530]:
              - img "ecommerce website products"
              - heading "Rs. 1100" [level=2] [ref=e531]
              - paragraph [ref=e532]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e533] [cursor=pointer]:
                - generic [ref=e534]: 
                - text: Add to cart
            - generic [ref=e535]:
              - heading "Rs. 1100" [level=2] [ref=e536]
              - paragraph [ref=e537]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e538] [cursor=pointer]:
                - generic [ref=e539]: 
                - text: Add to cart
          - list [ref=e541]:
            - listitem [ref=e542]:
              - link " View Product" [ref=e543] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e544]: 
                - text: View Product
        - generic [ref=e546]:
          - generic [ref=e547]:
            - generic [ref=e548]:
              - img "ecommerce website products"
              - heading "Rs. 849" [level=2] [ref=e549]
              - paragraph [ref=e550]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e551] [cursor=pointer]:
                - generic [ref=e552]: 
                - text: Add to cart
            - generic [ref=e553]:
              - heading "Rs. 849" [level=2] [ref=e554]
              - paragraph [ref=e555]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e556] [cursor=pointer]:
                - generic [ref=e557]: 
                - text: Add to cart
          - list [ref=e559]:
            - listitem [ref=e560]:
              - link " View Product" [ref=e561] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e562]: 
                - text: View Product
        - generic [ref=e564]:
          - generic [ref=e565]:
            - generic [ref=e566]:
              - img "ecommerce website products"
              - heading "Rs. 1299" [level=2] [ref=e567]
              - paragraph [ref=e568]:
                - text: Pure Cotton V-Neck
                - link "T-Shirt" [ref=e569] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e572] [cursor=pointer]:
                - generic [ref=e573]: 
                - text: Add to cart
            - generic [ref=e574]:
              - heading "Rs. 1299" [level=2] [ref=e575]
              - paragraph [ref=e576]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e577] [cursor=pointer]:
                - generic [ref=e578]: 
                - text: Add to cart
          - list [ref=e580]:
            - listitem [ref=e581]:
              - link " View Product" [ref=e582] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e583]: 
                - text: View Product
        - generic [ref=e585]:
          - generic [ref=e586]:
            - generic [ref=e587]:
              - img "ecommerce website products"
              - heading "Rs. 1000" [level=2] [ref=e588]
              - paragraph [ref=e589]: Green Side Placket Detail T-Shirt
              - generic [ref=e590] [cursor=pointer]:
                - generic [ref=e591]: 
                - text: Add to cart
            - generic [ref=e592]:
              - heading "Rs. 1000" [level=2] [ref=e593]
              - paragraph [ref=e594]: Green Side Placket Detail T-Shirt
              - generic [ref=e595] [cursor=pointer]:
                - generic [ref=e596]: 
                - text: Add to cart
          - list [ref=e598]:
            - listitem [ref=e599]:
              - link " View Product" [ref=e600] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e601]: 
                - text: View Product
        - generic [ref=e603]:
          - generic [ref=e604]:
            - generic [ref=e605]:
              - img "ecommerce website products"
              - heading "Rs. 1500" [level=2] [ref=e606]
              - paragraph [ref=e607]:
                - text: Premium Polo
                - link "T-Shirts" [ref=e608] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e611] [cursor=pointer]:
                - generic [ref=e612]: 
                - text: Add to cart
            - generic [ref=e613]:
              - heading "Rs. 1500" [level=2] [ref=e614]
              - paragraph [ref=e615]: Premium Polo T-Shirts
              - generic [ref=e616] [cursor=pointer]:
                - generic [ref=e617]: 
                - text: Add to cart
          - list [ref=e619]:
            - listitem [ref=e620]:
              - link " View Product" [ref=e621] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e622]: 
                - text: View Product
        - generic [ref=e624]:
          - generic [ref=e625]:
            - generic [ref=e626]:
              - img "ecommerce website products"
              - heading "Rs. 850" [level=2] [ref=e627]
              - paragraph [ref=e628]: Pure Cotton Neon Green Tshirt
              - generic [ref=e629] [cursor=pointer]:
                - generic [ref=e630]: 
                - text: Add to cart
            - generic [ref=e631]:
              - heading "Rs. 850" [level=2] [ref=e632]
              - paragraph [ref=e633]: Pure Cotton Neon Green Tshirt
              - generic [ref=e634] [cursor=pointer]:
                - generic [ref=e635]: 
                - text: Add to cart
          - list [ref=e637]:
            - listitem [ref=e638]:
              - link " View Product" [ref=e639] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e640]: 
                - text: View Product
        - generic [ref=e642]:
          - generic [ref=e643]:
            - generic [ref=e644]:
              - img "ecommerce website products"
              - heading "Rs. 799" [level=2] [ref=e645]
              - paragraph [ref=e646]: Soft Stretch Jeans
              - generic [ref=e647] [cursor=pointer]:
                - generic [ref=e648]: 
                - text: Add to cart
            - generic [ref=e649]:
              - heading "Rs. 799" [level=2] [ref=e650]
              - paragraph [ref=e651]: Soft Stretch Jeans
              - generic [ref=e652] [cursor=pointer]:
                - generic [ref=e653]: 
                - text: Add to cart
          - list [ref=e655]:
            - listitem [ref=e656]:
              - link " View Product" [ref=e657] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e658]: 
                - text: View Product
        - generic [ref=e660]:
          - generic [ref=e661]:
            - generic [ref=e662]:
              - img "ecommerce website products"
              - heading "Rs. 1200" [level=2] [ref=e663]
              - paragraph [ref=e664]: Regular Fit Straight Jeans
              - generic [ref=e665] [cursor=pointer]:
                - generic [ref=e666]: 
                - text: Add to cart
            - generic [ref=e667]:
              - heading "Rs. 1200" [level=2] [ref=e668]
              - paragraph [ref=e669]: Regular Fit Straight Jeans
              - generic [ref=e670] [cursor=pointer]:
                - generic [ref=e671]: 
                - text: Add to cart
          - list [ref=e673]:
            - listitem [ref=e674]:
              - link " View Product" [ref=e675] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e676]: 
                - text: View Product
        - generic [ref=e678]:
          - generic [ref=e679]:
            - generic [ref=e680]:
              - img "ecommerce website products"
              - heading "Rs. 1400" [level=2] [ref=e681]
              - paragraph [ref=e682]: Grunt Blue Slim Fit Jeans
              - generic [ref=e683] [cursor=pointer]:
                - generic [ref=e684]: 
                - text: Add to cart
            - generic [ref=e685]:
              - heading "Rs. 1400" [level=2] [ref=e686]
              - paragraph [ref=e687]: Grunt Blue Slim Fit Jeans
              - generic [ref=e688] [cursor=pointer]:
                - generic [ref=e689]: 
                - text: Add to cart
          - list [ref=e691]:
            - listitem [ref=e692]:
              - link " View Product" [ref=e693] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e694]: 
                - text: View Product
        - generic [ref=e696]:
          - generic [ref=e697]:
            - generic [ref=e698]:
              - img "ecommerce website products"
              - heading "Rs. 2300" [level=2] [ref=e699]
              - paragraph [ref=e700]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e701] [cursor=pointer]:
                - generic [ref=e702]: 
                - text: Add to cart
            - generic [ref=e703]:
              - heading "Rs. 2300" [level=2] [ref=e704]
              - paragraph [ref=e705]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e706] [cursor=pointer]:
                - generic [ref=e707]: 
                - text: Add to cart
          - list [ref=e709]:
            - listitem [ref=e710]:
              - link " View Product" [ref=e711] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e712]: 
                - text: View Product
        - generic [ref=e714]:
          - generic [ref=e715]:
            - generic [ref=e716]:
              - img "ecommerce website products"
              - heading "Rs. 3000" [level=2] [ref=e717]
              - paragraph [ref=e718]: Cotton Silk Hand Block Print Saree
              - generic [ref=e719] [cursor=pointer]:
                - generic [ref=e720]: 
                - text: Add to cart
            - generic [ref=e721]:
              - heading "Rs. 3000" [level=2] [ref=e722]
              - paragraph [ref=e723]: Cotton Silk Hand Block Print Saree
              - generic [ref=e724] [cursor=pointer]:
                - generic [ref=e725]: 
                - text: Add to cart
          - list [ref=e727]:
            - listitem [ref=e728]:
              - link " View Product" [ref=e729] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e730]: 
                - text: View Product
        - generic [ref=e732]:
          - generic [ref=e733]:
            - generic [ref=e734]:
              - img "ecommerce website products"
              - heading "Rs. 3500" [level=2] [ref=e735]
              - paragraph [ref=e736]: Rust Red Linen Saree
              - generic [ref=e737] [cursor=pointer]:
                - generic [ref=e738]: 
                - text: Add to cart
            - generic [ref=e739]:
              - heading "Rs. 3500" [level=2] [ref=e740]
              - paragraph [ref=e741]: Rust Red Linen Saree
              - generic [ref=e742] [cursor=pointer]:
                - generic [ref=e743]: 
                - text: Add to cart
          - list [ref=e745]:
            - listitem [ref=e746]:
              - link " View Product" [ref=e747] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e748]: 
                - text: View Product
        - generic [ref=e750]:
          - generic [ref=e751]:
            - generic [ref=e752]:
              - img "ecommerce website products"
              - heading "Rs. 5000" [level=2] [ref=e753]
              - paragraph [ref=e754]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e755] [cursor=pointer]:
                - generic [ref=e756]: 
                - text: Add to cart
            - generic [ref=e757]:
              - heading "Rs. 5000" [level=2] [ref=e758]
              - paragraph [ref=e759]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e760] [cursor=pointer]:
                - generic [ref=e761]: 
                - text: Add to cart
          - list [ref=e763]:
            - listitem [ref=e764]:
              - link " View Product" [ref=e765] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e766]: 
                - text: View Product
        - generic [ref=e768]:
          - generic [ref=e769]:
            - generic [ref=e770]:
              - img "ecommerce website products"
              - heading "Rs. 1400" [level=2] [ref=e771]
              - paragraph [ref=e772]: Lace Top For Women
              - generic [ref=e773] [cursor=pointer]:
                - generic [ref=e774]: 
                - text: Add to cart
            - generic [ref=e775]:
              - heading "Rs. 1400" [level=2] [ref=e776]
              - paragraph [ref=e777]: Lace Top For Women
              - generic [ref=e778] [cursor=pointer]:
                - generic [ref=e779]: 
                - text: Add to cart
          - list [ref=e781]:
            - listitem [ref=e782]:
              - link " View Product" [ref=e783] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e784]: 
                - text: View Product
        - generic [ref=e786]:
          - generic [ref=e787]:
            - generic [ref=e788]:
              - img "ecommerce website products"
              - heading "Rs. 1389" [level=2] [ref=e789]
              - paragraph [ref=e790]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e791] [cursor=pointer]:
                - generic [ref=e792]: 
                - text: Add to cart
            - generic [ref=e793]:
              - heading "Rs. 1389" [level=2] [ref=e794]
              - paragraph [ref=e795]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e796] [cursor=pointer]:
                - generic [ref=e797]: 
                - text: Add to cart
          - list [ref=e799]:
            - listitem [ref=e800]:
              - link " View Product" [ref=e801] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e802]: 
                - text: View Product
      - generic [ref=e803]:
        - heading "recommended items" [level=2] [ref=e804]
        - generic [ref=e805]:
          - generic [ref=e806]:
            - text:   
            - generic:
              - generic [ref=e810]:
                - img "ecommerce website products" [ref=e811]
                - heading "Rs. 1500" [level=2] [ref=e812]
                - paragraph [ref=e813]: Stylish Dress
                - generic [ref=e814] [cursor=pointer]:
                  - generic [ref=e815]: 
                  - text: Add to cart
              - generic [ref=e819]:
                - img "ecommerce website products" [ref=e820]
                - heading "Rs. 600" [level=2] [ref=e821]
                - paragraph [ref=e822]: Winter Top
                - generic [ref=e823] [cursor=pointer]:
                  - generic [ref=e824]: 
                  - text: Add to cart
              - generic [ref=e828]:
                - img "ecommerce website products" [ref=e829]
                - heading "Rs. 400" [level=2] [ref=e830]
                - paragraph [ref=e831]: Summer White Top
                - generic [ref=e832] [cursor=pointer]:
                  - generic [ref=e833]: 
                  - text: Add to cart
          - link "" [ref=e834] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
          - link "" [ref=e836] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
  - insertion [ref=e839]
  - contentinfo [ref=e841]:
    - generic [ref=e846]:
      - heading "Subscription" [level=2] [ref=e847]
      - generic [ref=e848]:
        - textbox "Your email address" [ref=e849]
        - button "" [ref=e850] [cursor=pointer]
        - paragraph [ref=e852]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e856]: Copyright © 2021 All rights reserved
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
      |                       ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: /Test Cases/i }) resolved to 2 elements:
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