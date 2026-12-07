# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\HomeTest.spec.ts >> Automation Exercise - Home Page Test Suite >> TC14 - Verify Navigation to Test Cases Page
- Location: tests\UI\HomeTest.spec.ts:144:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Test Cases' }) resolved to 2 elements:
    1) <a href="/test_cases">…</a> aka getByRole('link', { name: ' Test Cases' })
    2) <a href="/test_cases" class="test_cases_list">…</a> aka getByRole('link', { name: 'Test Cases', exact: true })

Call log:
  - waiting for getByRole('link', { name: 'Test Cases' })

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
      - generic [ref=e86]:
        - heading "Brands" [level=2] [ref=e87]
        - list [ref=e89]:
          - listitem [ref=e90]:
            - link "(6) Polo" [ref=e91] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e92]: (6)
              - text: Polo
          - listitem [ref=e93]:
            - link "(5) H&M" [ref=e94] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e95]: (5)
              - text: H&M
          - listitem [ref=e96]:
            - link "(5) Madame" [ref=e97] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e98]: (5)
              - text: Madame
          - listitem [ref=e99]:
            - link "(3) Mast & Harbour" [ref=e100] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e101]: (3)
              - text: Mast & Harbour
          - listitem [ref=e102]:
            - link "(4) Babyhug" [ref=e103] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e104]: (4)
              - text: Babyhug
          - listitem [ref=e105]:
            - link "(3) Allen Solly Junior" [ref=e106] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e107]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e108]:
            - link "(3) Kookie Kids" [ref=e109] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e110]: (3)
              - text: Kookie Kids
          - listitem [ref=e111]:
            - link "(5) Biba" [ref=e112] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e113]: (5)
              - text: Biba
    - generic [ref=e114]:
      - generic [ref=e115]:
        - heading "Features Items" [level=2] [ref=e116]
        - generic [ref=e118]:
          - generic [ref=e119]:
            - generic [ref=e120]:
              - img "ecommerce website products" [ref=e121]
              - heading "Rs. 500" [level=2] [ref=e122]
              - paragraph [ref=e123]: Blue Top
              - generic [ref=e124] [cursor=pointer]:
                - generic [ref=e125]: 
                - text: Add to cart
            - generic [ref=e126]:
              - heading "Rs. 500" [level=2] [ref=e127]
              - paragraph [ref=e128]: Blue Top
              - generic [ref=e129] [cursor=pointer]:
                - generic [ref=e130]: 
                - text: Add to cart
          - list [ref=e132]:
            - listitem [ref=e133]:
              - link " View Product" [ref=e134] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e135]: 
                - text: View Product
        - generic [ref=e137]:
          - generic [ref=e138]:
            - generic [ref=e139]:
              - img "ecommerce website products" [ref=e140]
              - heading "Rs. 400" [level=2] [ref=e141]
              - paragraph [ref=e142]: Men Tshirt
              - generic [ref=e143] [cursor=pointer]:
                - generic [ref=e144]: 
                - text: Add to cart
            - generic [ref=e145]:
              - heading "Rs. 400" [level=2] [ref=e146]
              - paragraph [ref=e147]: Men Tshirt
              - generic [ref=e148] [cursor=pointer]:
                - generic [ref=e149]: 
                - text: Add to cart
          - list [ref=e151]:
            - listitem [ref=e152]:
              - link " View Product" [ref=e153] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e154]: 
                - text: View Product
        - generic [ref=e156]:
          - generic [ref=e157]:
            - generic [ref=e158]:
              - img "ecommerce website products" [ref=e159]
              - heading "Rs. 1000" [level=2] [ref=e160]
              - paragraph [ref=e161]: Sleeveless Dress
              - generic [ref=e162] [cursor=pointer]:
                - generic [ref=e163]: 
                - text: Add to cart
            - generic [ref=e164]:
              - heading "Rs. 1000" [level=2] [ref=e165]
              - paragraph [ref=e166]: Sleeveless Dress
              - generic [ref=e167] [cursor=pointer]:
                - generic [ref=e168]: 
                - text: Add to cart
          - list [ref=e170]:
            - listitem [ref=e171]:
              - link " View Product" [ref=e172] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e173]: 
                - text: View Product
        - generic [ref=e175]:
          - generic [ref=e176]:
            - generic [ref=e177]:
              - img "ecommerce website products" [ref=e178]
              - heading "Rs. 1500" [level=2] [ref=e179]
              - paragraph [ref=e180]: Stylish Dress
              - generic [ref=e181] [cursor=pointer]:
                - generic [ref=e182]: 
                - text: Add to cart
            - generic [ref=e183]:
              - heading "Rs. 1500" [level=2] [ref=e184]
              - paragraph [ref=e185]: Stylish Dress
              - generic [ref=e186] [cursor=pointer]:
                - generic [ref=e187]: 
                - text: Add to cart
          - list [ref=e189]:
            - listitem [ref=e190]:
              - link " View Product" [ref=e191] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e192]: 
                - text: View Product
        - generic [ref=e194]:
          - generic [ref=e195]:
            - generic [ref=e196]:
              - img "ecommerce website products" [ref=e197]
              - heading "Rs. 600" [level=2] [ref=e198]
              - paragraph [ref=e199]: Winter Top
              - generic [ref=e200] [cursor=pointer]:
                - generic [ref=e201]: 
                - text: Add to cart
            - generic [ref=e202]:
              - heading "Rs. 600" [level=2] [ref=e203]
              - paragraph [ref=e204]: Winter Top
              - generic [ref=e205] [cursor=pointer]:
                - generic [ref=e206]: 
                - text: Add to cart
          - list [ref=e208]:
            - listitem [ref=e209]:
              - link " View Product" [ref=e210] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e211]: 
                - text: View Product
        - generic [ref=e213]:
          - generic [ref=e214]:
            - generic [ref=e215]:
              - img "ecommerce website products" [ref=e216]
              - heading "Rs. 400" [level=2] [ref=e217]
              - paragraph [ref=e218]: Summer White Top
              - generic [ref=e219] [cursor=pointer]:
                - generic [ref=e220]: 
                - text: Add to cart
            - generic [ref=e221]:
              - heading "Rs. 400" [level=2] [ref=e222]
              - paragraph [ref=e223]: Summer White Top
              - generic [ref=e224] [cursor=pointer]:
                - generic [ref=e225]: 
                - text: Add to cart
          - list [ref=e227]:
            - listitem [ref=e228]:
              - link " View Product" [ref=e229] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e230]: 
                - text: View Product
        - generic [ref=e232]:
          - generic [ref=e233]:
            - generic [ref=e234]:
              - img "ecommerce website products" [ref=e235]
              - heading "Rs. 1000" [level=2] [ref=e236]
              - paragraph [ref=e237]: Madame Top For Women
              - generic [ref=e238] [cursor=pointer]:
                - generic [ref=e239]: 
                - text: Add to cart
            - generic [ref=e240]:
              - heading "Rs. 1000" [level=2] [ref=e241]
              - paragraph [ref=e242]: Madame Top For Women
              - generic [ref=e243] [cursor=pointer]:
                - generic [ref=e244]: 
                - text: Add to cart
          - list [ref=e246]:
            - listitem [ref=e247]:
              - link " View Product" [ref=e248] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e249]: 
                - text: View Product
        - generic [ref=e251]:
          - generic [ref=e252]:
            - generic [ref=e253]:
              - img "ecommerce website products" [ref=e254]
              - heading "Rs. 700" [level=2] [ref=e255]
              - paragraph [ref=e256]: Fancy Green Top
              - generic [ref=e257] [cursor=pointer]:
                - generic [ref=e258]: 
                - text: Add to cart
            - generic [ref=e259]:
              - heading "Rs. 700" [level=2] [ref=e260]
              - paragraph [ref=e261]: Fancy Green Top
              - generic [ref=e262] [cursor=pointer]:
                - generic [ref=e263]: 
                - text: Add to cart
          - list [ref=e265]:
            - listitem [ref=e266]:
              - link " View Product" [ref=e267] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e268]: 
                - text: View Product
        - generic [ref=e270]:
          - generic [ref=e271]:
            - generic [ref=e272]:
              - img "ecommerce website products" [ref=e273]
              - heading "Rs. 499" [level=2] [ref=e274]
              - paragraph [ref=e275]: Sleeves Printed Top - White
              - generic [ref=e276] [cursor=pointer]:
                - generic [ref=e277]: 
                - text: Add to cart
            - generic [ref=e278]:
              - heading "Rs. 499" [level=2] [ref=e279]
              - paragraph [ref=e280]: Sleeves Printed Top - White
              - generic [ref=e281] [cursor=pointer]:
                - generic [ref=e282]: 
                - text: Add to cart
          - list [ref=e284]:
            - listitem [ref=e285]:
              - link " View Product" [ref=e286] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e287]: 
                - text: View Product
        - generic [ref=e289]:
          - generic [ref=e290]:
            - generic [ref=e291]:
              - img "ecommerce website products" [ref=e292]
              - heading "Rs. 359" [level=2] [ref=e293]
              - paragraph [ref=e294]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e295] [cursor=pointer]:
                - generic [ref=e296]: 
                - text: Add to cart
            - generic [ref=e297]:
              - heading "Rs. 359" [level=2] [ref=e298]
              - paragraph [ref=e299]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e300] [cursor=pointer]:
                - generic [ref=e301]: 
                - text: Add to cart
          - list [ref=e303]:
            - listitem [ref=e304]:
              - link " View Product" [ref=e305] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e306]: 
                - text: View Product
        - generic [ref=e308]:
          - generic [ref=e309]:
            - generic [ref=e310]:
              - img "ecommerce website products" [ref=e311]
              - heading "Rs. 278" [level=2] [ref=e312]
              - paragraph [ref=e313]: Frozen Tops For Kids
              - generic [ref=e314] [cursor=pointer]:
                - generic [ref=e315]: 
                - text: Add to cart
            - generic [ref=e316]:
              - heading "Rs. 278" [level=2] [ref=e317]
              - paragraph [ref=e318]: Frozen Tops For Kids
              - generic [ref=e319] [cursor=pointer]:
                - generic [ref=e320]: 
                - text: Add to cart
          - list [ref=e322]:
            - listitem [ref=e323]:
              - link " View Product" [ref=e324] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e325]: 
                - text: View Product
        - generic [ref=e327]:
          - generic [ref=e328]:
            - generic [ref=e329]:
              - img "ecommerce website products"
              - heading "Rs. 679" [level=2] [ref=e330]
              - paragraph [ref=e331]: Full Sleeves Top Cherry - Pink
              - generic [ref=e332] [cursor=pointer]:
                - generic [ref=e333]: 
                - text: Add to cart
            - generic [ref=e334]:
              - heading "Rs. 679" [level=2] [ref=e335]
              - paragraph [ref=e336]: Full Sleeves Top Cherry - Pink
              - generic [ref=e337] [cursor=pointer]:
                - generic [ref=e338]: 
                - text: Add to cart
          - list [ref=e340]:
            - listitem [ref=e341]:
              - link " View Product" [ref=e342] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e343]: 
                - text: View Product
        - generic [ref=e345]:
          - generic [ref=e346]:
            - generic [ref=e347]:
              - img "ecommerce website products"
              - heading "Rs. 315" [level=2] [ref=e348]
              - paragraph [ref=e349]: Printed Off Shoulder Top - White
              - generic [ref=e350] [cursor=pointer]:
                - generic [ref=e351]: 
                - text: Add to cart
            - generic [ref=e352]:
              - heading "Rs. 315" [level=2] [ref=e353]
              - paragraph [ref=e354]: Printed Off Shoulder Top - White
              - generic [ref=e355] [cursor=pointer]:
                - generic [ref=e356]: 
                - text: Add to cart
          - list [ref=e358]:
            - listitem [ref=e359]:
              - link " View Product" [ref=e360] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e361]: 
                - text: View Product
        - generic [ref=e363]:
          - generic [ref=e364]:
            - generic [ref=e365]:
              - img "ecommerce website products"
              - heading "Rs. 478" [level=2] [ref=e366]
              - paragraph [ref=e367]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e368] [cursor=pointer]:
                - generic [ref=e369]: 
                - text: Add to cart
            - generic [ref=e370]:
              - heading "Rs. 478" [level=2] [ref=e371]
              - paragraph [ref=e372]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e373] [cursor=pointer]:
                - generic [ref=e374]: 
                - text: Add to cart
          - list [ref=e376]:
            - listitem [ref=e377]:
              - link " View Product" [ref=e378] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e379]: 
                - text: View Product
        - generic [ref=e381]:
          - generic [ref=e382]:
            - generic [ref=e383]:
              - img "ecommerce website products"
              - heading "Rs. 1200" [level=2] [ref=e384]
              - paragraph [ref=e385]: Little Girls Mr. Panda Shirt
              - generic [ref=e386] [cursor=pointer]:
                - generic [ref=e387]: 
                - text: Add to cart
            - generic [ref=e388]:
              - heading "Rs. 1200" [level=2] [ref=e389]
              - paragraph [ref=e390]: Little Girls Mr. Panda Shirt
              - generic [ref=e391] [cursor=pointer]:
                - generic [ref=e392]: 
                - text: Add to cart
          - list [ref=e394]:
            - listitem [ref=e395]:
              - link " View Product" [ref=e396] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e397]: 
                - text: View Product
        - generic [ref=e399]:
          - generic [ref=e400]:
            - generic [ref=e401]:
              - img "ecommerce website products"
              - heading "Rs. 1050" [level=2] [ref=e402]
              - paragraph [ref=e403]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e404] [cursor=pointer]:
                - generic [ref=e405]: 
                - text: Add to cart
            - generic [ref=e406]:
              - heading "Rs. 1050" [level=2] [ref=e407]
              - paragraph [ref=e408]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e409] [cursor=pointer]:
                - generic [ref=e410]: 
                - text: Add to cart
          - list [ref=e412]:
            - listitem [ref=e413]:
              - link " View Product" [ref=e414] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e415]: 
                - text: View Product
        - generic [ref=e417]:
          - generic [ref=e418]:
            - generic [ref=e419]:
              - img "ecommerce website products"
              - heading "Rs. 1190" [level=2] [ref=e420]
              - paragraph [ref=e421]: Cotton Mull Embroidered Dress
              - generic [ref=e422] [cursor=pointer]:
                - generic [ref=e423]: 
                - text: Add to cart
            - generic [ref=e424]:
              - heading "Rs. 1190" [level=2] [ref=e425]
              - paragraph [ref=e426]: Cotton Mull Embroidered Dress
              - generic [ref=e427] [cursor=pointer]:
                - generic [ref=e428]: 
                - text: Add to cart
          - list [ref=e430]:
            - listitem [ref=e431]:
              - link " View Product" [ref=e432] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e433]: 
                - text: View Product
        - generic [ref=e435]:
          - generic [ref=e436]:
            - generic [ref=e437]:
              - img "ecommerce website products"
              - heading "Rs. 1530" [level=2] [ref=e438]
              - paragraph [ref=e439]: Blue Cotton Indie Mickey Dress
              - generic [ref=e440] [cursor=pointer]:
                - generic [ref=e441]: 
                - text: Add to cart
            - generic [ref=e442]:
              - heading "Rs. 1530" [level=2] [ref=e443]
              - paragraph [ref=e444]: Blue Cotton Indie Mickey Dress
              - generic [ref=e445] [cursor=pointer]:
                - generic [ref=e446]: 
                - text: Add to cart
          - list [ref=e448]:
            - listitem [ref=e449]:
              - link " View Product" [ref=e450] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e451]: 
                - text: View Product
        - generic [ref=e453]:
          - generic [ref=e454]:
            - generic [ref=e455]:
              - img "ecommerce website products"
              - heading "Rs. 1600" [level=2] [ref=e456]
              - paragraph [ref=e457]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e458] [cursor=pointer]:
                - generic [ref=e459]: 
                - text: Add to cart
            - generic [ref=e460]:
              - heading "Rs. 1600" [level=2] [ref=e461]
              - paragraph [ref=e462]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e463] [cursor=pointer]:
                - generic [ref=e464]: 
                - text: Add to cart
          - list [ref=e466]:
            - listitem [ref=e467]:
              - link " View Product" [ref=e468] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e469]: 
                - text: View Product
        - generic [ref=e471]:
          - generic [ref=e472]:
            - generic [ref=e473]:
              - img "ecommerce website products"
              - heading "Rs. 1100" [level=2] [ref=e474]
              - paragraph [ref=e475]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e476] [cursor=pointer]:
                - generic [ref=e477]: 
                - text: Add to cart
            - generic [ref=e478]:
              - heading "Rs. 1100" [level=2] [ref=e479]
              - paragraph [ref=e480]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e481] [cursor=pointer]:
                - generic [ref=e482]: 
                - text: Add to cart
          - list [ref=e484]:
            - listitem [ref=e485]:
              - link " View Product" [ref=e486] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e487]: 
                - text: View Product
        - generic [ref=e489]:
          - generic [ref=e490]:
            - generic [ref=e491]:
              - img "ecommerce website products"
              - heading "Rs. 849" [level=2] [ref=e492]
              - paragraph [ref=e493]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e494] [cursor=pointer]:
                - generic [ref=e495]: 
                - text: Add to cart
            - generic [ref=e496]:
              - heading "Rs. 849" [level=2] [ref=e497]
              - paragraph [ref=e498]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e499] [cursor=pointer]:
                - generic [ref=e500]: 
                - text: Add to cart
          - list [ref=e502]:
            - listitem [ref=e503]:
              - link " View Product" [ref=e504] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e505]: 
                - text: View Product
        - generic [ref=e507]:
          - generic [ref=e508]:
            - generic [ref=e509]:
              - img "ecommerce website products"
              - heading "Rs. 1299" [level=2] [ref=e510]
              - paragraph [ref=e511]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e512] [cursor=pointer]:
                - generic [ref=e513]: 
                - text: Add to cart
            - generic [ref=e514]:
              - heading "Rs. 1299" [level=2] [ref=e515]
              - paragraph [ref=e516]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e517] [cursor=pointer]:
                - generic [ref=e518]: 
                - text: Add to cart
          - list [ref=e520]:
            - listitem [ref=e521]:
              - link " View Product" [ref=e522] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e523]: 
                - text: View Product
        - generic [ref=e525]:
          - generic [ref=e526]:
            - generic [ref=e527]:
              - img "ecommerce website products"
              - heading "Rs. 1000" [level=2] [ref=e528]
              - paragraph [ref=e529]: Green Side Placket Detail T-Shirt
              - generic [ref=e530] [cursor=pointer]:
                - generic [ref=e531]: 
                - text: Add to cart
            - generic [ref=e532]:
              - heading "Rs. 1000" [level=2] [ref=e533]
              - paragraph [ref=e534]: Green Side Placket Detail T-Shirt
              - generic [ref=e535] [cursor=pointer]:
                - generic [ref=e536]: 
                - text: Add to cart
          - list [ref=e538]:
            - listitem [ref=e539]:
              - link " View Product" [ref=e540] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e541]: 
                - text: View Product
        - generic [ref=e543]:
          - generic [ref=e544]:
            - generic [ref=e545]:
              - img "ecommerce website products"
              - heading "Rs. 1500" [level=2] [ref=e546]
              - paragraph [ref=e547]: Premium Polo T-Shirts
              - generic [ref=e548] [cursor=pointer]:
                - generic [ref=e549]: 
                - text: Add to cart
            - generic [ref=e550]:
              - heading "Rs. 1500" [level=2] [ref=e551]
              - paragraph [ref=e552]: Premium Polo T-Shirts
              - generic [ref=e553] [cursor=pointer]:
                - generic [ref=e554]: 
                - text: Add to cart
          - list [ref=e556]:
            - listitem [ref=e557]:
              - link " View Product" [ref=e558] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e559]: 
                - text: View Product
        - generic [ref=e561]:
          - generic [ref=e562]:
            - generic [ref=e563]:
              - img "ecommerce website products"
              - heading "Rs. 850" [level=2] [ref=e564]
              - paragraph [ref=e565]: Pure Cotton Neon Green Tshirt
              - generic [ref=e566] [cursor=pointer]:
                - generic [ref=e567]: 
                - text: Add to cart
            - generic [ref=e568]:
              - heading "Rs. 850" [level=2] [ref=e569]
              - paragraph [ref=e570]: Pure Cotton Neon Green Tshirt
              - generic [ref=e571] [cursor=pointer]:
                - generic [ref=e572]: 
                - text: Add to cart
          - list [ref=e574]:
            - listitem [ref=e575]:
              - link " View Product" [ref=e576] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e577]: 
                - text: View Product
        - generic [ref=e579]:
          - generic [ref=e580]:
            - generic [ref=e581]:
              - img "ecommerce website products"
              - heading "Rs. 799" [level=2] [ref=e582]
              - paragraph [ref=e583]: Soft Stretch Jeans
              - generic [ref=e584] [cursor=pointer]:
                - generic [ref=e585]: 
                - text: Add to cart
            - generic [ref=e586]:
              - heading "Rs. 799" [level=2] [ref=e587]
              - paragraph [ref=e588]: Soft Stretch Jeans
              - generic [ref=e589] [cursor=pointer]:
                - generic [ref=e590]: 
                - text: Add to cart
          - list [ref=e592]:
            - listitem [ref=e593]:
              - link " View Product" [ref=e594] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e595]: 
                - text: View Product
        - generic [ref=e597]:
          - generic [ref=e598]:
            - generic [ref=e599]:
              - img "ecommerce website products"
              - heading "Rs. 1200" [level=2] [ref=e600]
              - paragraph [ref=e601]: Regular Fit Straight Jeans
              - generic [ref=e602] [cursor=pointer]:
                - generic [ref=e603]: 
                - text: Add to cart
            - generic [ref=e604]:
              - heading "Rs. 1200" [level=2] [ref=e605]
              - paragraph [ref=e606]: Regular Fit Straight Jeans
              - generic [ref=e607] [cursor=pointer]:
                - generic [ref=e608]: 
                - text: Add to cart
          - list [ref=e610]:
            - listitem [ref=e611]:
              - link " View Product" [ref=e612] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e613]: 
                - text: View Product
        - generic [ref=e615]:
          - generic [ref=e616]:
            - generic [ref=e617]:
              - img "ecommerce website products"
              - heading "Rs. 1400" [level=2] [ref=e618]
              - paragraph [ref=e619]: Grunt Blue Slim Fit Jeans
              - generic [ref=e620] [cursor=pointer]:
                - generic [ref=e621]: 
                - text: Add to cart
            - generic [ref=e622]:
              - heading "Rs. 1400" [level=2] [ref=e623]
              - paragraph [ref=e624]: Grunt Blue Slim Fit Jeans
              - generic [ref=e625] [cursor=pointer]:
                - generic [ref=e626]: 
                - text: Add to cart
          - list [ref=e628]:
            - listitem [ref=e629]:
              - link " View Product" [ref=e630] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e631]: 
                - text: View Product
        - generic [ref=e633]:
          - generic [ref=e634]:
            - generic [ref=e635]:
              - img "ecommerce website products"
              - heading "Rs. 2300" [level=2] [ref=e636]
              - paragraph [ref=e637]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e638] [cursor=pointer]:
                - generic [ref=e639]: 
                - text: Add to cart
            - generic [ref=e640]:
              - heading "Rs. 2300" [level=2] [ref=e641]
              - paragraph [ref=e642]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e643] [cursor=pointer]:
                - generic [ref=e644]: 
                - text: Add to cart
          - list [ref=e646]:
            - listitem [ref=e647]:
              - link " View Product" [ref=e648] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e649]: 
                - text: View Product
        - generic [ref=e651]:
          - generic [ref=e652]:
            - generic [ref=e653]:
              - img "ecommerce website products"
              - heading "Rs. 3000" [level=2] [ref=e654]
              - paragraph [ref=e655]: Cotton Silk Hand Block Print Saree
              - generic [ref=e656] [cursor=pointer]:
                - generic [ref=e657]: 
                - text: Add to cart
            - generic [ref=e658]:
              - heading "Rs. 3000" [level=2] [ref=e659]
              - paragraph [ref=e660]: Cotton Silk Hand Block Print Saree
              - generic [ref=e661] [cursor=pointer]:
                - generic [ref=e662]: 
                - text: Add to cart
          - list [ref=e664]:
            - listitem [ref=e665]:
              - link " View Product" [ref=e666] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e667]: 
                - text: View Product
        - generic [ref=e669]:
          - generic [ref=e670]:
            - generic [ref=e671]:
              - img "ecommerce website products"
              - heading "Rs. 3500" [level=2] [ref=e672]
              - paragraph [ref=e673]: Rust Red Linen Saree
              - generic [ref=e674] [cursor=pointer]:
                - generic [ref=e675]: 
                - text: Add to cart
            - generic [ref=e676]:
              - heading "Rs. 3500" [level=2] [ref=e677]
              - paragraph [ref=e678]: Rust Red Linen Saree
              - generic [ref=e679] [cursor=pointer]:
                - generic [ref=e680]: 
                - text: Add to cart
          - list [ref=e682]:
            - listitem [ref=e683]:
              - link " View Product" [ref=e684] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e685]: 
                - text: View Product
        - generic [ref=e687]:
          - generic [ref=e688]:
            - generic [ref=e689]:
              - img "ecommerce website products"
              - heading "Rs. 5000" [level=2] [ref=e690]
              - paragraph [ref=e691]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e692] [cursor=pointer]:
                - generic [ref=e693]: 
                - text: Add to cart
            - generic [ref=e694]:
              - heading "Rs. 5000" [level=2] [ref=e695]
              - paragraph [ref=e696]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e697] [cursor=pointer]:
                - generic [ref=e698]: 
                - text: Add to cart
          - list [ref=e700]:
            - listitem [ref=e701]:
              - link " View Product" [ref=e702] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e703]: 
                - text: View Product
        - generic [ref=e705]:
          - generic [ref=e706]:
            - generic [ref=e707]:
              - img "ecommerce website products"
              - heading "Rs. 1400" [level=2] [ref=e708]
              - paragraph [ref=e709]: Lace Top For Women
              - generic [ref=e710] [cursor=pointer]:
                - generic [ref=e711]: 
                - text: Add to cart
            - generic [ref=e712]:
              - heading "Rs. 1400" [level=2] [ref=e713]
              - paragraph [ref=e714]: Lace Top For Women
              - generic [ref=e715] [cursor=pointer]:
                - generic [ref=e716]: 
                - text: Add to cart
          - list [ref=e718]:
            - listitem [ref=e719]:
              - link " View Product" [ref=e720] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e721]: 
                - text: View Product
        - generic [ref=e723]:
          - generic [ref=e724]:
            - generic [ref=e725]:
              - img "ecommerce website products"
              - heading "Rs. 1389" [level=2] [ref=e726]
              - paragraph [ref=e727]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e728] [cursor=pointer]:
                - generic [ref=e729]: 
                - text: Add to cart
            - generic [ref=e730]:
              - heading "Rs. 1389" [level=2] [ref=e731]
              - paragraph [ref=e732]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e733] [cursor=pointer]:
                - generic [ref=e734]: 
                - text: Add to cart
          - list [ref=e736]:
            - listitem [ref=e737]:
              - link " View Product" [ref=e738] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e739]: 
                - text: View Product
      - generic [ref=e740]:
        - heading "recommended items" [level=2] [ref=e741]
        - generic [ref=e742]:
          - generic [ref=e743]:
            - text:   
            - generic:
              - generic [ref=e747]:
                - img "ecommerce website products" [ref=e748]
                - heading "Rs. 1500" [level=2] [ref=e749]
                - paragraph [ref=e750]: Stylish Dress
                - generic [ref=e751] [cursor=pointer]:
                  - generic [ref=e752]: 
                  - text: Add to cart
              - generic [ref=e756]:
                - img "ecommerce website products" [ref=e757]
                - heading "Rs. 600" [level=2] [ref=e758]
                - paragraph [ref=e759]: Winter Top
                - generic [ref=e760] [cursor=pointer]:
                  - generic [ref=e761]: 
                  - text: Add to cart
              - generic [ref=e765]:
                - img "ecommerce website products" [ref=e766]
                - heading "Rs. 400" [level=2] [ref=e767]
                - paragraph [ref=e768]: Summer White Top
                - generic [ref=e769] [cursor=pointer]:
                  - generic [ref=e770]: 
                  - text: Add to cart
          - link "" [ref=e771] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
          - link "" [ref=e773] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
  - contentinfo [ref=e775]:
    - generic [ref=e780]:
      - heading "Subscription" [level=2] [ref=e781]
      - generic [ref=e782]:
        - textbox "Your email address" [ref=e783]
        - button "" [ref=e784] [cursor=pointer]
        - paragraph [ref=e786]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e790]: Copyright © 2021 All rights reserved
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
      |                       ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Test Cases' }) resolved to 2 elements:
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