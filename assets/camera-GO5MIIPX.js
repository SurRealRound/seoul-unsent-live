/*! hls.js 1.6.15 with camera AVC sample repair
Copyright (c) 2017 Dailymotion (http://www.dailymotion.com)

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

src/remux/mp4-generator.js and src/demux/exp-golomb.ts implementation in this project
are derived from the HLS library for video.js (https://github.com/videojs/videojs-contrib-hls)

That work is also covered by the Apache 2 License, following copyright:
Copyright (c) 2013-2015 Brightcove


THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

The MIT License (MIT)

Copyright (c) 2014 Arnout Kazemier

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   Copyright 2016 Tom Jenkinson

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.


                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright 2023 Streaming Video Technology Alliance

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

Streaming Video Technology Alliance Common Media Library Copyright (c) 2023
Streaming Video Technology Alliance

---

The following implementations in this project are derived from the `hls.js`
library (https://github.com/video-dev/hls.js/)

- src/id3.ts
- src/608.ts

```
Copyright (c) 2017 Dailymotion (http://www.dailymotion.com)

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

		http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

src/remux/mp4-generator.js and src/demux/exp-golomb.ts implementation in this project
are derived from the HLS library for video.js (https://github.com/videojs/videojs-contrib-hls)

That work is also covered by the Apache 2 License, following copyright:
Copyright (c) 2013-2015 Brightcove


THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

---

The following implementations in this project is derived from the
`structured-field-values` library
(https://github.com/Jxck/structured-field-values)

- src/structuredfield.ts

```
MIT License

Copyright (c) 2020 Jxck

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

The following implementation in this project is derived from the `dash.js`
library (https://github.com/Dash-Industry-Forum/dash.js/)

- src/608.ts

```
# dash.js BSD License Agreement

The copyright in this software is being made available under the BSD License, included below. This software may be subject to other third party and contributor rights, including patent rights, and no such rights are granted under this license.

**Copyright (c) 2015, Dash Industry Forum.
**All rights reserved.**

* Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:
* Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
* Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the  documentation and/or other materials provided with the distribution.
* Neither the name of the Dash Industry Forum nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

**THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS “AS IS” AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.**
```

---

The following implementation in this project is derived from the `shaka-player`
library (https://github.com/shaka-project/shaka-player/)

- src/dash/processUriTemplate.ts

```
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

-----

Contains code from https://github.com/mozilla/language-mapping-list

The MIT License (MIT)

Copyright (c) 2013 Ali Al Dallal

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

-----

Contains code from https://github.com/Dash-Industry-Forum/dash.js
(See lib/mss/mss_utils.js and lib/transmuxer/mss_transmuxer.js)

dash.js BSD License Agreement

Copyright 2015 Dash Industry Forum

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

 - Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.
 - Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.
 - Neither the name of the Dash Industry Forum nor the names of its
   contributors may be used to endorse or promote products derived from this
   software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS “AS IS” AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

-----

Contains code from https://github.com/TobiasNickel/tXml
(See lib/util/tXml.js)

tXml MIT License Agreement

Copyright 2015 Tobias Nickel

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

-----

Contains code from https://github.com/toji/gl-matrix
(See ui/gl_matrix/matrix_4x4.js and ui/gl_matrix/matrix_quaternion.js)

The MIT License (MIT)

Copyright (c) 2015-2021, Brandon Jones, Colin MacKenzie IV.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE
```

---

The following implementation in this project is derived from the `tXml` library
(https://github.com/TobiasNickel/tXml)

- src/utils/parseXml.ts

```
The MIT License (MIT)

Copyright (c) 2015 Tobias Nickel

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

The following implementation in this project is derived from the
`codem-isoboxer` library (https://github.com/Dash-Industry-Forum/codem-isoboxer)

- src/iso/bmff/\*

```
Copyright (c) 2015 Hiro, Sjoerd Tieleman

http://madebyhiro.com/

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

---

The following implementation in this project is derived from the
`vtt.js` library (https://github.com/videojs/vtt.js)

- src/webvtt/WebVttParser.ts

```
Copyright Brightcove, Inc. and contributors

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

```

---
 */
(()=>{var Hr=Object.create;var tt=Object.defineProperty;var Kr=Object.getOwnPropertyDescriptor;var $r=Object.getOwnPropertyNames;var Yr=Object.getPrototypeOf,zr=Object.prototype.hasOwnProperty;var jr=(n,e,t)=>e in n?tt(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ht=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var Wr=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of $r(e))!zr.call(n,i)&&i!==t&&tt(n,i,{get:()=>e[i],enumerable:!(r=Kr(e,i))||r.enumerable});return n};var Kt=(n,e,t)=>(t=n!=null?Hr(Yr(n)):{},Wr(e||!n||!n.__esModule?tt(t,"default",{value:n,enumerable:!0}):t,n));var h=(n,e,t)=>jr(n,typeof e!="symbol"?e+"":e,t);var Yt=Ht((Yn,rt)=>{"use strict";var Xr=Object.prototype.hasOwnProperty,Z="~";function Ee(){}Object.create&&(Ee.prototype=Object.create(null),new Ee().__proto__||(Z=!1));function qr(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function $t(n,e,t,r,i){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new qr(t,r||n,i),a=Z?Z+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],s]:n._events[a].push(s):(n._events[a]=s,n._eventsCount++),n}function we(n,e){--n._eventsCount===0?n._events=new Ee:delete n._events[e]}function W(){this._events=new Ee,this._eventsCount=0}W.prototype.eventNames=function(){var e=[],t,r;if(this._eventsCount===0)return e;for(r in t=this._events)Xr.call(t,r)&&e.push(Z?r.slice(1):r);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};W.prototype.listeners=function(e){var t=Z?Z+e:e,r=this._events[t];if(!r)return[];if(r.fn)return[r.fn];for(var i=0,s=r.length,a=new Array(s);i<s;i++)a[i]=r[i].fn;return a};W.prototype.listenerCount=function(e){var t=Z?Z+e:e,r=this._events[t];return r?r.fn?1:r.length:0};W.prototype.emit=function(e,t,r,i,s,a){var u=Z?Z+e:e;if(!this._events[u])return!1;var o=this._events[u],l=arguments.length,d,c;if(o.fn){switch(o.once&&this.removeListener(e,o.fn,void 0,!0),l){case 1:return o.fn.call(o.context),!0;case 2:return o.fn.call(o.context,t),!0;case 3:return o.fn.call(o.context,t,r),!0;case 4:return o.fn.call(o.context,t,r,i),!0;case 5:return o.fn.call(o.context,t,r,i,s),!0;case 6:return o.fn.call(o.context,t,r,i,s,a),!0}for(c=1,d=new Array(l-1);c<l;c++)d[c-1]=arguments[c];o.fn.apply(o.context,d)}else{var f=o.length,x;for(c=0;c<f;c++)switch(o[c].once&&this.removeListener(e,o[c].fn,void 0,!0),l){case 1:o[c].fn.call(o[c].context);break;case 2:o[c].fn.call(o[c].context,t);break;case 3:o[c].fn.call(o[c].context,t,r);break;case 4:o[c].fn.call(o[c].context,t,r,i);break;default:if(!d)for(x=1,d=new Array(l-1);x<l;x++)d[x-1]=arguments[x];o[c].fn.apply(o[c].context,d)}}return!0};W.prototype.on=function(e,t,r){return $t(this,e,t,r,!1)};W.prototype.once=function(e,t,r){return $t(this,e,t,r,!0)};W.prototype.removeListener=function(e,t,r,i){var s=Z?Z+e:e;if(!this._events[s])return this;if(!t)return we(this,s),this;var a=this._events[s];if(a.fn)a.fn===t&&(!i||a.once)&&(!r||a.context===r)&&we(this,s);else{for(var u=0,o=[],l=a.length;u<l;u++)(a[u].fn!==t||i&&!a[u].once||r&&a[u].context!==r)&&o.push(a[u]);o.length?this._events[s]=o.length===1?o[0]:o:we(this,s)}return this};W.prototype.removeAllListeners=function(e){var t;return e?(t=Z?Z+e:e,this._events[t]&&we(this,t)):(this._events=new Ee,this._eventsCount=0),this};W.prototype.off=W.prototype.removeListener;W.prototype.addListener=W.prototype.on;W.prefixed=Z;W.EventEmitter=W;typeof rt<"u"&&(rt.exports=W)});var dr=Ht((ve,lt)=>{(function(n){var e=/^(?=((?:[a-zA-Z0-9+\-.]+:)?))\1(?=((?:\/\/[^\/?#]*)?))\2(?=((?:(?:[^?#\/]*\/)*[^;?#\/]*)?))\3((?:;[^?#]*)?)(\?[^#]*)?(#[^]*)?$/,t=/^(?=([^\/?#]*))\1([^]*)$/,r=/(?:\/|^)\.(?=\/)/g,i=/(?:\/|^)\.\.\/(?!\.\.\/)[^\/]*(?=\/)/g,s={buildAbsoluteURL:function(a,u,o){if(o=o||{},a=a.trim(),u=u.trim(),!u){if(!o.alwaysNormalize)return a;var l=s.parseURL(a);if(!l)throw new Error("Error trying to parse base URL.");return l.path=s.normalizePath(l.path),s.buildURLFromParts(l)}var d=s.parseURL(u);if(!d)throw new Error("Error trying to parse relative URL.");if(d.scheme)return o.alwaysNormalize?(d.path=s.normalizePath(d.path),s.buildURLFromParts(d)):u;var c=s.parseURL(a);if(!c)throw new Error("Error trying to parse base URL.");if(!c.netLoc&&c.path&&c.path[0]!=="/"){var f=t.exec(c.path);c.netLoc=f[1],c.path=f[2]}c.netLoc&&!c.path&&(c.path="/");var x={scheme:c.scheme,netLoc:d.netLoc,path:null,params:d.params,query:d.query,fragment:d.fragment};if(!d.netLoc&&(x.netLoc=c.netLoc,d.path[0]!=="/"))if(!d.path)x.path=c.path,d.params||(x.params=c.params,d.query||(x.query=c.query));else{var m=c.path,y=m.substring(0,m.lastIndexOf("/")+1)+d.path;x.path=s.normalizePath(y)}return x.path===null&&(x.path=o.alwaysNormalize?s.normalizePath(d.path):d.path),s.buildURLFromParts(x)},parseURL:function(a){var u=e.exec(a);return u?{scheme:u[1]||"",netLoc:u[2]||"",path:u[3]||"",params:u[4]||"",query:u[5]||"",fragment:u[6]||""}:null},normalizePath:function(a){for(a=a.split("").reverse().join("").replace(r,"");a.length!==(a=a.replace(i,"")).length;);return a.split("").reverse().join("")},buildURLFromParts:function(a){return a.scheme+a.netLoc+a.path+a.params+a.query+a.fragment}};typeof ve=="object"&&typeof lt=="object"?lt.exports=s:typeof define=="function"&&define.amd?define([],function(){return s}):typeof ve=="object"?ve.URLToolkit=s:n.URLToolkit=s})(ve)});var nt=Kt(Yt(),1);function Fe(n,e){return e+10<=n.length&&n[e]===51&&n[e+1]===68&&n[e+2]===73&&n[e+3]<255&&n[e+4]<255&&n[e+6]<128&&n[e+7]<128&&n[e+8]<128&&n[e+9]<128}function he(n,e){return e+10<=n.length&&n[e]===73&&n[e+1]===68&&n[e+2]===51&&n[e+3]<255&&n[e+4]<255&&n[e+6]<128&&n[e+7]<128&&n[e+8]<128&&n[e+9]<128}function oe(n,e){let t=0;return t=(n[e]&127)<<21,t|=(n[e+1]&127)<<14,t|=(n[e+2]&127)<<7,t|=n[e+3]&127,t}function ue(n,e){let t=e,r=0;for(;he(n,e);){r+=10;let i=oe(n,e+6);r+=i,Fe(n,e+10)&&(r+=10),e+=r}if(r>0)return n.subarray(t,t+r)}var ye=class{constructor(e,t){h(this,"trace");h(this,"debug");h(this,"log");h(this,"warn");h(this,"info");h(this,"error");let r=`[${e}]:`;this.trace=le,this.debug=t.debug.bind(null,r),this.log=t.log.bind(null,r),this.warn=t.warn.bind(null,r),this.info=t.info.bind(null,r),this.error=t.error.bind(null,r)}},le=function(){},Zr={trace:le,debug:le,log:le,warn:le,info:le,error:le};function at(){return Object.assign({},Zr)}function Qr(n,e){let t=self.console[n];return t?t.bind(self.console,`${e?"["+e+"] ":""}[${n}] >`):le}function zt(n,e,t){return e[n]?e[n].bind(e):Qr(n,t)}var it=at();function jt(n,e,t){let r=at();if(typeof console=="object"&&n===!0||typeof n=="object"){let i=["debug","log","info","warn","error"];i.forEach(s=>{r[s]=zt(s,n,t)});try{r.log(`Debug logs enabled for "${e}" in hls.js version 1.6.15`)}catch{return at()}i.forEach(s=>{it[s]=zt(s,n)})}else Object.assign(it,r);return r}var Q=it;function Jr(n,e,t,r){let i=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],s=e[t+2],a=s>>2&15;if(a>12){let x=new Error(`invalid ADTS sampling index:${a}`);n.emit("hlsError","hlsError",{type:"mediaError",details:"fragParsingError",fatal:!0,error:x,reason:x.message});return}let u=(s>>6&3)+1,o=e[t+3]>>6&3|(s&1)<<2,l="mp4a.40."+u,d=i[a],c=a;(u===5||u===29)&&(c-=3);let f=[u<<3|(c&14)>>1,(c&1)<<7|o<<3];return Q.log(`manifest codec:${r}, parsed codec:${l}, channels:${o}, rate:${d} (ADTS object type:${u} sampling index:${a})`),{config:f,samplerate:d,channelCount:o,codec:l,parsedCodec:l,manifestCodec:r}}function Wt(n,e){return n[e]===255&&(n[e+1]&246)===240}function Xt(n,e){return n[e+1]&1?7:9}function st(n,e){return(n[e+3]&3)<<11|n[e+4]<<3|(n[e+5]&224)>>>5}function en(n,e){return e+5<n.length}function De(n,e){return e+1<n.length&&Wt(n,e)}function qt(n,e){return en(n,e)&&Wt(n,e)&&st(n,e)<=n.length-e}function Zt(n,e){if(De(n,e)){let t=Xt(n,e);if(e+t>=n.length)return!1;let r=st(n,e);if(r<=t)return!1;let i=e+r;return i===n.length||De(n,i)}return!1}function Ne(n,e,t,r,i){if(!n.samplerate){let s=Jr(e,t,r,i);if(!s)return;Object.assign(n,s)}}function ot(n){return 1024*9e4/n}function tn(n,e){let t=Xt(n,e);if(e+t<=n.length){let r=st(n,e)-t;if(r>0)return{headerLength:t,frameLength:r}}}function Ve(n,e,t,r,i){let s=ot(n.samplerate),a=r+i*s,u=tn(e,t),o;if(u){let{frameLength:c,headerLength:f}=u,x=f+c,m=Math.max(0,t+x-e.length);m?(o=new Uint8Array(x-f),o.set(e.subarray(t+f,e.length),0)):o=e.subarray(t+f,t+x);let y={unit:o,pts:a};return m||n.samples.push(y),{sample:y,length:x,missing:m}}let l=e.length-t;return o=new Uint8Array(l),o.set(e.subarray(t,e.length),0),{sample:{unit:o,pts:a},length:l,missing:-1}}function Jt(n,e){return he(n,e)&&oe(n,e+6)+10<=n.length-e}function X(n,e=!1){if(typeof TextDecoder<"u"){let l=new TextDecoder("utf-8").decode(n);if(e){let d=l.indexOf("\0");return d!==-1?l.substring(0,d):l}return l.replace(/\0/g,"")}let t=n.length,r,i,s,a="",u=0;for(;u<t;){if(r=n[u++],r===0&&e)return a;if(r===0||r===3)continue;switch(r>>4){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:a+=String.fromCharCode(r);break;case 12:case 13:i=n[u++],a+=String.fromCharCode((r&31)<<6|i&63);break;case 14:i=n[u++],s=n[u++],a+=String.fromCharCode((r&15)<<12|(i&63)<<6|(s&63)<<0);break;default:}}return a}function er(n){return n instanceof ArrayBuffer?n:n.byteOffset==0&&n.byteLength==n.buffer.byteLength?n.buffer:new Uint8Array(n).buffer}function Ge(n,e=0,t=1/0){return rn(n,e,t,Uint8Array)}function rn(n,e,t,r){let i=nn(n),s=1;"BYTES_PER_ELEMENT"in r&&(s=r.BYTES_PER_ELEMENT);let a=an(n)?n.byteOffset:0,u=(a+n.byteLength)/s,o=(a+e)/s,l=Math.floor(Math.max(0,Math.min(o,u))),d=Math.floor(Math.min(l+Math.max(t,0),u));return new r(i,l,d-l)}function nn(n){return n instanceof ArrayBuffer?n:n.buffer}function an(n){return n&&n.buffer instanceof ArrayBuffer&&n.byteLength!==void 0&&n.byteOffset!==void 0}function tr(n){let e={key:n.type,description:"",data:"",mimeType:null,pictureType:null},t=3;if(n.size<2)return;if(n.data[0]!==t){console.log("Ignore frame with unrecognized character encoding");return}let r=n.data.subarray(1).indexOf(0);if(r===-1)return;let i=X(Ge(n.data,1,r)),s=n.data[2+r],a=n.data.subarray(3+r).indexOf(0);if(a===-1)return;let u=X(Ge(n.data,3+r,a)),o;return i==="-->"?o=X(Ge(n.data,4+r+a)):o=er(n.data.subarray(4+r+a)),e.mimeType=i,e.pictureType=s,e.description=u,e.data=o,e}function rr(n){if(n.size<2)return;let e=X(n.data,!0),t=new Uint8Array(n.data.subarray(e.length+1));return{key:n.type,info:e,data:t.buffer}}function nr(n){if(n.size<2)return;if(n.type==="TXXX"){let t=1,r=X(n.data.subarray(t),!0);t+=r.length+1;let i=X(n.data.subarray(t));return{key:n.type,info:r,data:i}}let e=X(n.data.subarray(1));return{key:n.type,info:"",data:e}}function ar(n){if(n.type==="WXXX"){if(n.size<2)return;let t=1,r=X(n.data.subarray(t),!0);t+=r.length+1;let i=X(n.data.subarray(t));return{key:n.type,info:r,data:i}}let e=X(n.data);return{key:n.type,info:"",data:e}}function ir(n){return n.type==="PRIV"?rr(n):n.type[0]==="W"?ar(n):n.type==="APIC"?tr(n):nr(n)}function sr(n){let e=String.fromCharCode(n[0],n[1],n[2],n[3]),t=oe(n,4),r=10;return{type:e,size:t,data:n.subarray(r,r+t)}}var He=10,sn=10;function or(n){let e=0,t=[];for(;he(n,e);){let r=oe(n,e+6);n[e+5]>>6&1&&(e+=He),e+=He;let i=e+r;for(;e+sn<i;){let s=sr(n.subarray(e)),a=ir(s);a&&t.push(a),e+=s.size+He}Fe(n,e)&&(e+=He)}return t}function ur(n){return n&&n.key==="PRIV"&&n.info==="com.apple.streaming.transportStreamTimestamp"}function lr(n){if(n.data.byteLength===8){let e=new Uint8Array(n.data),t=e[3]&1,r=(e[4]<<23)+(e[5]<<15)+(e[6]<<7)+e[7];return r/=45,t&&(r+=4772185884e-2),Math.round(r)}}function _e(n){let e=or(n);for(let t=0;t<e.length;t++){let r=e[t];if(ur(r))return lr(r)}}function ut(n){let e="";for(let t=0;t<n.length;t++){let r=n[t].toString(16);r.length<2&&(r="0"+r),e+=r}return e}var on=Kt(dr());var cr=Math.pow(2,32)-1,ln=[].push,Ye={video:1,audio:2,id3:3,text:4};function Y(n){return String.fromCharCode.apply(null,n)}function pr(n,e){let t=n[e]<<8|n[e+1];return t<0?65536+t:t}function U(n,e){let t=fr(n,e);return t<0?4294967296+t:t}function mr(n,e){let t=U(n,e);return t*=Math.pow(2,32),t+=U(n,e+4),t}function fr(n,e){return n[e]<<24|n[e+1]<<16|n[e+2]<<8|n[e+3]}function xr(n){let e=n.byteLength;for(let t=0;t<e;){let r=U(n,t);if(r>8&&n[t+4]===109&&n[t+5]===111&&n[t+6]===111&&n[t+7]===102)return!0;t=r>1?t+r:e}return!1}function w(n,e){let t=[];if(!e.length)return t;let r=n.byteLength;for(let i=0;i<r;){let s=U(n,i),a=Y(n.subarray(i+4,i+8)),u=s>1?i+s:r;if(a===e[0])if(e.length===1)t.push(n.subarray(i+8,u));else{let o=w(n.subarray(i+8,u),e.slice(1));o.length&&ln.apply(t,o)}i=u}return t}function dn(n){let e=[],t=n[0],r=8,i=U(n,r);r+=4;let s=0,a=0;t===0?(s=U(n,r),a=U(n,r+4),r+=8):(s=mr(n,r),a=mr(n,r+8),r+=16),r+=2;let u=n.length+a,o=pr(n,r);r+=2;for(let l=0;l<o;l++){let d=r,c=U(n,d);d+=4;let f=c&2147483647;if((c&2147483648)>>>31===1)return Q.warn("SIDX has hierarchical references (not supported)"),null;let m=U(n,d);d+=4,e.push({referenceSize:f,subsegmentDuration:m,info:{duration:m/i,start:u,end:u+f-1}}),u+=f,d+=4,r=d}return{earliestPresentationTime:s,timescale:i,version:t,referencesCount:o,references:e}}function ze(n){let e=[],t=w(n,["moov","trak"]);for(let i=0;i<t.length;i++){let s=t[i],a=w(s,["tkhd"])[0];if(a){let u=a[0],o=U(a,u===0?12:20),l=w(s,["mdia","mdhd"])[0];if(l){u=l[0];let d=U(l,u===0?12:20),c=w(s,["mdia","hdlr"])[0];if(c){let f=Y(c.subarray(8,12)),x={soun:"audio",vide:"video"}[f],m=w(s,["mdia","minf","stbl","stsd"])[0],y=cn(m);x?(e[o]={timescale:d,type:x,stsd:y},e[x]={timescale:d,id:o,...y}):e[o]={timescale:d,type:f,stsd:y}}}}}return w(n,["moov","mvex","trex"]).forEach(i=>{let s=U(i,4),a=e[s];a&&(a.default={duration:U(i,12),flags:U(i,20)})}),e}function cn(n){let e=n.subarray(8),t=e.subarray(86),r=Y(e.subarray(4,8)),i=r,s,a=r==="enca"||r==="encv";if(a){let l=w(e,[r])[0].subarray(r==="enca"?28:78);w(l,["sinf"]).forEach(c=>{let f=w(c,["schm"])[0];if(f){let x=Y(f.subarray(4,8));if(x==="cbcs"||x==="cenc"){let m=w(c,["frma"])[0];m&&(i=Y(m))}}})}let u=i;switch(i){case"avc1":case"avc2":case"avc3":case"avc4":{let o=w(t,["avcC"])[0];o&&o.length>3&&(i+="."+$e(o[1])+$e(o[2])+$e(o[3]),s=Ke(u==="avc1"?"dva1":"dvav",t));break}case"mp4a":{let o=w(e,[r])[0],l=w(o.subarray(28),["esds"])[0];if(l&&l.length>7){let d=4;if(l[d++]!==3)break;d=dt(l,d),d+=2;let c=l[d++];if(c&128&&(d+=2),c&64&&(d+=l[d++]),l[d++]!==4)break;d=dt(l,d);let f=l[d++];if(f===64)i+="."+$e(f);else break;if(d+=12,l[d++]!==5)break;d=dt(l,d);let x=l[d++],m=(x&248)>>3;m===31&&(m+=1+((x&7)<<3)+((l[d]&224)>>5)),i+="."+m}break}case"hvc1":case"hev1":{let o=w(t,["hvcC"])[0];if(o&&o.length>12){let l=o[1],d=["","A","B","C"][l>>6],c=l&31,f=U(o,2),x=(l&32)>>5?"H":"L",m=o[12],y=o.subarray(6,12);i+="."+d+c,i+="."+mn(f).toString(16).toUpperCase(),i+="."+x+m;let g="";for(let D=y.length;D--;){let S=y[D];(S||g)&&(g="."+S.toString(16).toUpperCase()+g)}i+=g}s=Ke(u=="hev1"?"dvhe":"dvh1",t);break}case"dvh1":case"dvhe":case"dvav":case"dva1":case"dav1":{i=Ke(i,t)||i;break}case"vp09":{let o=w(t,["vpcC"])[0];if(o&&o.length>6){let l=o[4],d=o[5],c=o[6]>>4&15;i+="."+ne(l)+"."+ne(d)+"."+ne(c)}break}case"av01":{let o=w(t,["av1C"])[0];if(o&&o.length>2){let l=o[1]>>>5,d=o[1]&31,c=o[2]>>>7?"H":"M",f=(o[2]&64)>>6,x=(o[2]&32)>>5,m=l===2&&f?x?12:10:f?10:8,y=(o[2]&16)>>4,g=(o[2]&8)>>3,D=(o[2]&4)>>2,S=o[2]&3;i+="."+l+"."+ne(d)+c+"."+ne(m)+"."+y+"."+g+D+S+"."+ne(1)+"."+ne(1)+"."+ne(1)+"."+0,s=Ke("dav1",t)}break}case"ac-3":case"ec-3":case"alac":case"fLaC":case"Opus":default:break}return{codec:i,encrypted:a,supplemental:s}}function Ke(n,e){let t=w(e,["dvvC"]),r=t.length?t[0]:w(e,["dvcC"])[0];if(r){let i=r[2]>>1&127,s=r[2]<<5&32|r[3]>>3&31;return n+"."+ne(i)+"."+ne(s)}}function mn(n){let e=0;for(let t=0;t<32;t++)e|=(n>>t&1)<<31-t;return e>>>0}function dt(n,e){let t=e+5;for(;n[e++]&128&&e<t;);return e}function $e(n){return("0"+n.toString(16).toUpperCase()).slice(-2)}function ne(n){return(n<10?"0":"")+n}function hr(n,e){if(!n||!e)return;let t=e.keyId;t&&e.isCommonEncryption&&pn(n,(r,i)=>{let s=r.subarray(8,24);s.some(a=>a!==0)||(Q.log(`[eme] Patching keyId in 'enc${i?"a":"v"}>sinf>>tenc' box: ${ut(s)} -> ${ut(t)}`),r.set(t,8))})}function pn(n,e){w(n,["moov","trak"]).forEach(r=>{let i=w(r,["mdia","minf","stbl","stsd"])[0];if(!i)return;let s=i.subarray(8),a=w(s,["enca"]),u=a.length>0;u||(a=w(s,["encv"])),a.forEach(o=>{let l=u?o.subarray(28):o.subarray(78);w(l,["sinf"]).forEach(c=>{let f=fn(c);f&&e(f,u)})})})}function fn(n){let e=w(n,["schm"])[0];if(e){let t=Y(e.subarray(4,8));if(t==="cbcs"||t==="cenc"){let r=w(n,["schi","tenc"])[0];if(r)return r}}}function yr(n,e,t){let r={},i=w(n,["moof","traf"]);for(let s=0;s<i.length;s++){let a=i[s],u=w(a,["tfhd"])[0],o=U(u,4),l=e[o];if(!l)continue;r[o]||(r[o]={start:NaN,duration:0,sampleCount:0,timescale:l.timescale,type:l.type});let d=r[o],c=w(a,["tfdt"])[0];if(c){let b=c[0],A=U(c,4);b===1&&(A===cr?t.warn("[mp4-demuxer]: Ignoring assumed invalid signed 64-bit track fragment decode time"):(A*=cr+1,A+=U(c,8))),Number.isFinite(A)&&(!Number.isFinite(d.start)||A<d.start)&&(d.start=A)}let f=l.default,x=U(u,0)|f?.flags,m=f?.duration||0;x&8&&(x&2?m=U(u,12):m=U(u,8));let y=w(a,["trun"]),g=d.start||0,D=0,S=m;for(let b=0;b<y.length;b++){let A=y[b],I=U(A,4),L=d.sampleCount;d.sampleCount+=I;let T=A[3]&1,_=A[3]&4,k=A[2]&1,C=A[2]&2,R=A[2]&4,B=A[2]&8,O=8,$=I;for(T&&(O+=4),_&&I&&(!(A[O+1]&1)&&d.keyFrameIndex===void 0&&(d.keyFrameIndex=L),O+=4,k?(S=U(A,O),O+=4):S=m,C&&(O+=4),B&&(O+=4),g+=S,D+=S,$--);$--;)k?(S=U(A,O),O+=4):S=m,C&&(O+=4),R&&(A[O+1]&1||d.keyFrameIndex===void 0&&(d.keyFrameIndex=d.sampleCount-($+1),d.keyFrameStart=g),O+=4),B&&(O+=4),g+=S,D+=S;!D&&m&&(D+=m*I)}d.duration+=D}if(!Object.keys(r).some(s=>r[s].duration)){let s=1/0,a=0,u=w(n,["sidx"]);for(let o=0;o<u.length;o++){let l=dn(u[o]);if(l?.references){s=Math.min(s,l.earliestPresentationTime/l.timescale);let d=l.references.reduce((c,f)=>c+f.info.duration||0,0);a=Math.max(a,d+l.earliestPresentationTime/l.timescale)}}a&&Number.isFinite(a)&&Object.keys(r).forEach(o=>{r[o].duration||(r[o].duration=a*r[o].timescale-r[o].start)})}return r}function gr(n){let e={valid:null,remainder:null},t=w(n,["moof"]);if(t.length<2)return e.remainder=n,e;let r=t[t.length-1];return e.valid=n.slice(0,r.byteOffset-8),e.remainder=n.slice(r.byteOffset-8),e}function q(n,e){let t=new Uint8Array(n.length+e.length);return t.set(n),t.set(e,n.length),t}function ct(n,e){let t=[],r=e.samples,i=e.timescale,s=e.id,a=!1;return w(r,["moof"]).map(o=>{let l=o.byteOffset-8;w(o,["traf"]).map(c=>{let f=w(c,["tfdt"]).map(x=>{let m=x[0],y=U(x,4);return m===1&&(y*=Math.pow(2,32),y+=U(x,8)),y/i})[0];return f!==void 0&&(n=f),w(c,["tfhd"]).map(x=>{let m=U(x,4),y=U(x,0)&16777215,g=(y&1)!==0,D=(y&2)!==0,S=(y&8)!==0,b=0,A=(y&16)!==0,I=0,L=(y&32)!==0,T=8;m===s&&(g&&(T+=8),D&&(T+=4),S&&(b=U(x,T),T+=4),A&&(I=U(x,T),T+=4),L&&(T+=4),e.type==="video"&&(a=br(e.codec)),w(c,["trun"]).map(_=>{let k=_[0],C=U(_,0)&16777215,R=(C&1)!==0,B=0,O=(C&4)!==0,$=(C&256)!==0,F=0,j=(C&512)!==0,P=0,M=(C&1024)!==0,G=(C&2048)!==0,re=0,J=U(_,4),E=8;R&&(B=U(_,E),E+=4),O&&(E+=4);let v=B+l;for(let N=0;N<J;N++){if($?(F=U(_,E),E+=4):F=b,j?(P=U(_,E),E+=4):P=I,M&&(E+=4),G&&(k===0?re=U(_,E):re=fr(_,E),E+=4),e.type==="video"){let H=0;for(;H<P;){let V=U(r,v);if(v+=4,xn(a,r[v])){let K=r.subarray(v,v+V);je(K,a?2:1,n+re/i,t)}v+=V,H+=V+4}}n+=F/i}}))})})}),t}function br(n){if(!n)return!1;let e=n.substring(0,4);return e==="hvc1"||e==="hev1"||e==="dvh1"||e==="dvhe"}function xn(n,e){if(n){let t=e>>1&63;return t===39||t===40}else return(e&31)===6}function je(n,e,t,r){let i=mt(n),s=0;s+=e;let a=0,u=0,o=0;for(;s<i.length;){a=0;do{if(s>=i.length)break;o=i[s++],a+=o}while(o===255);u=0;do{if(s>=i.length)break;o=i[s++],u+=o}while(o===255);let l=i.length-s,d=s;if(u<l)s+=u;else if(u>l){Q.error(`Malformed SEI payload. ${u} is too small, only ${l} bytes left to parse.`);break}if(a===4){if(i[d++]===181){let f=pr(i,d);if(d+=2,f===49){let x=U(i,d);if(d+=4,x===1195456820){let m=i[d++];if(m===3){let y=i[d++],g=31&y,D=64&y,S=D?2+g*3:0,b=new Uint8Array(S);if(D){b[0]=y;for(let A=1;A<S;A++)b[A]=i[d++]}r.push({type:m,payloadType:a,pts:t,bytes:b})}}}}}else if(a===5&&u>16){let c=[];for(let m=0;m<16;m++){let y=i[d++].toString(16);c.push(y.length==1?"0"+y:y),(m===3||m===5||m===7||m===9)&&c.push("-")}let f=u-16,x=new Uint8Array(f);for(let m=0;m<f;m++)x[m]=i[d++];r.push({payloadType:a,pts:t,uuid:c.join(""),userData:X(x),userDataBytes:x})}}}function mt(n){let e=n.byteLength,t=[],r=1;for(;r<e-2;)n[r]===0&&n[r+1]===0&&n[r+2]===3?(t.push(r+2),r+=2):r++;if(t.length===0)return n;let i=e-t.length,s=new Uint8Array(i),a=0;for(r=0;r<i;a++,r++)a===t[0]&&(a++,t.shift()),s[r]=n[a];return s}function Tr(n){let e=n[0],t="",r="",i=0,s=0,a=0,u=0,o=0,l=0;if(e===0){for(;Y(n.subarray(l,l+1))!=="\0";)t+=Y(n.subarray(l,l+1)),l+=1;for(t+=Y(n.subarray(l,l+1)),l+=1;Y(n.subarray(l,l+1))!=="\0";)r+=Y(n.subarray(l,l+1)),l+=1;r+=Y(n.subarray(l,l+1)),l+=1,i=U(n,12),s=U(n,16),u=U(n,20),o=U(n,24),l=28}else if(e===1){l+=4,i=U(n,l),l+=4;let c=U(n,l);l+=4;let f=U(n,l);for(l+=4,a=2**32*c+f,Number.isSafeInteger(a)||(a=Number.MAX_SAFE_INTEGER,Q.warn("Presentation time exceeds safe integer limit and wrapped to max safe integer in parsing emsg box")),u=U(n,l),l+=4,o=U(n,l),l+=4;Y(n.subarray(l,l+1))!=="\0";)t+=Y(n.subarray(l,l+1)),l+=1;for(t+=Y(n.subarray(l,l+1)),l+=1;Y(n.subarray(l,l+1))!=="\0";)r+=Y(n.subarray(l,l+1)),l+=1;r+=Y(n.subarray(l,l+1)),l+=1}let d=n.subarray(l,n.byteLength);return{schemeIdUri:t,value:r,timeScale:i,presentationTime:a,presentationTimeDelta:s,eventDuration:u,id:o,payload:d}}function ee(n="",e=9e4){return{type:n,id:-1,pid:-1,inputTimeScale:e,sequenceNumber:-1,samples:[],dropped:0}}var pt=class{constructor(){h(this,"_audioTrack");h(this,"_id3Track");h(this,"frameIndex",0);h(this,"cachedData",null);h(this,"basePTS",null);h(this,"initPTS",null);h(this,"lastPTS",null)}resetInitSegment(e,t,r,i){this._id3Track={type:"id3",id:3,pid:-1,inputTimeScale:9e4,sequenceNumber:0,samples:[],dropped:0}}resetTimeStamp(e){this.initPTS=e,this.resetContiguity()}resetContiguity(){this.basePTS=null,this.lastPTS=null,this.frameIndex=0}canParse(e,t){return!1}appendFrame(e,t,r){}demux(e,t){this.cachedData&&(e=q(this.cachedData,e),this.cachedData=null);let r=ue(e,0),i=r?r.length:0,s,a=this._audioTrack,u=this._id3Track,o=r?_e(r):void 0,l=e.length;for((this.basePTS===null||this.frameIndex===0&&Number.isFinite(o))&&(this.basePTS=hn(o,t,this.initPTS),this.lastPTS=this.basePTS),this.lastPTS===null&&(this.lastPTS=this.basePTS),r&&r.length>0&&u.samples.push({pts:this.lastPTS,dts:this.lastPTS,data:r,type:"org.id3",duration:Number.POSITIVE_INFINITY});i<l;){if(this.canParse(e,i)){let d=this.appendFrame(a,e,i);d?(this.frameIndex++,this.lastPTS=d.sample.pts,i+=d.length,s=i):i=l}else Jt(e,i)?(r=ue(e,i),u.samples.push({pts:this.lastPTS,dts:this.lastPTS,data:r,type:"org.id3",duration:Number.POSITIVE_INFINITY}),i+=r.length,s=i):i++;if(i===l&&s!==l){let d=e.slice(s);this.cachedData?this.cachedData=q(this.cachedData,d):this.cachedData=d}}return{audioTrack:a,videoTrack:ee(),id3Track:u,textTrack:ee()}}demuxSampleAes(e,t,r){return Promise.reject(new Error(`[${this}] This demuxer does not support Sample-AES decryption`))}flush(e){let t=this.cachedData;return t&&(this.cachedData=null,this.demux(t,0)),{audioTrack:this._audioTrack,videoTrack:ee(),id3Track:this._id3Track,textTrack:ee()}}destroy(){this.cachedData=null,this._audioTrack=this._id3Track=void 0}},hn=(n,e,t)=>{if(Number.isFinite(n))return n*90;let r=t?t.baseTime*9e4/t.timescale:0;return e*9e4+r},Ie=pt;var We=null,yn=[32,64,96,128,160,192,224,256,288,320,352,384,416,448,32,48,56,64,80,96,112,128,160,192,224,256,320,384,32,40,48,56,64,80,96,112,128,160,192,224,256,320,32,48,56,64,80,96,112,128,144,160,176,192,224,256,8,16,24,32,40,48,56,64,80,96,112,128,144,160],gn=[44100,48e3,32e3,22050,24e3,16e3,11025,12e3,8e3],bn=[[0,72,144,12],[0,0,0,0],[0,72,144,12],[0,144,144,12]],Tn=[0,1,1,4];function Xe(n,e,t,r,i){if(t+24>e.length)return;let s=Ar(e,t);if(s&&t+s.frameLength<=e.length){let a=s.samplesPerFrame*9e4/s.sampleRate,u=r+i*a,o={unit:e.subarray(t,t+s.frameLength),pts:u,dts:u};return n.config=[],n.channelCount=s.channelCount,n.samplerate=s.sampleRate,n.samples.push(o),{sample:o,length:s.frameLength,missing:0}}}function Ar(n,e){let t=n[e+1]>>3&3,r=n[e+1]>>1&3,i=n[e+2]>>4&15,s=n[e+2]>>2&3;if(t!==1&&i!==0&&i!==15&&s!==3){let a=n[e+2]>>1&1,u=n[e+3]>>6,o=t===3?3-r:r===3?3:4,l=yn[o*14+i-1]*1e3,c=gn[(t===3?0:t===2?1:2)*3+s],f=u===3?1:2,x=bn[t][r],m=Tn[r],y=x*8*m,g=Math.floor(x*l/c+a)*m;if(We===null){let b=(navigator.userAgent||"").match(/Chrome\/(\d+)/i);We=b?parseInt(b[1]):0}return!!We&&We<=87&&r===2&&l>=224e3&&u===0&&(n[e+3]=n[e+3]|128),{sampleRate:c,channelCount:f,frameLength:g,samplesPerFrame:y}}}function ft(n,e){return n[e]===255&&(n[e+1]&224)===224&&(n[e+1]&6)!==0}function xt(n,e){return e+1<n.length&&ft(n,e)}function Er(n,e){return ft(n,e)&&4<=n.length-e}function qe(n,e){if(e+1<n.length&&ft(n,e)){let r=Ar(n,e),i=4;r?.frameLength&&(i=r.frameLength);let s=e+i;return s===n.length||xt(n,s)}return!1}var yt=class extends Ie{constructor(t,r){super();h(this,"observer");h(this,"config");this.observer=t,this.config=r}resetInitSegment(t,r,i,s){super.resetInitSegment(t,r,i,s),this._audioTrack={container:"audio/adts",type:"audio",id:2,pid:-1,sequenceNumber:0,segmentCodec:"aac",samples:[],manifestCodec:r,duration:s,inputTimeScale:9e4,dropped:0}}static probe(t,r){if(!t)return!1;let s=ue(t,0)?.length||0;if(qe(t,s))return!1;for(let a=t.length;s<a;s++)if(Zt(t,s))return r.log("ADTS sync word found !"),!0;return!1}canParse(t,r){return qt(t,r)}appendFrame(t,r,i){Ne(t,this.observer,r,i,t.manifestCodec);let s=Ve(t,r,i,this.basePTS,this.frameIndex);if(s&&s.missing===0)return s}},Dr=yt;var gt=(n,e)=>{let t=0,r=5;e+=r;let i=new Uint32Array(1),s=new Uint32Array(1),a=new Uint8Array(1);for(;r>0;){a[0]=n[e];let u=Math.min(r,8),o=8-u;s[0]=4278190080>>>24+o<<o,i[0]=(a[0]&s[0])>>o,t=t?t<<u|i[0]:i[0],e+=1,r-=u}return t};var bt=class extends Ie{resetInitSegment(e,t,r,i){super.resetInitSegment(e,t,r,i),this._audioTrack={container:"audio/mpeg",type:"audio",id:2,pid:-1,sequenceNumber:0,segmentCodec:"mp3",samples:[],manifestCodec:t,duration:i,inputTimeScale:9e4,dropped:0}}static probe(e){if(!e)return!1;let t=ue(e,0),r=t?.length||0;if(t&&e[r]===11&&e[r+1]===119&&_e(t)!==void 0&&gt(e,r)<=16)return!1;for(let i=e.length;r<i;r++)if(qe(e,r))return Q.log("MPEG Audio sync word found !"),!0;return!1}canParse(e,t){return Er(e,t)}appendFrame(e,t,r){if(this.basePTS!==null)return Xe(e,t,r,this.basePTS,this.frameIndex)}},_r=bt;var Re=class{constructor(e,t,r){h(this,"subtle");h(this,"aesIV");h(this,"aesMode");this.subtle=e,this.aesIV=t,this.aesMode=r}decrypt(e,t){switch(this.aesMode){case 0:return this.subtle.decrypt({name:"AES-CBC",iv:this.aesIV},t,e);case 1:return this.subtle.decrypt({name:"AES-CTR",counter:this.aesIV,length:64},t,e);default:throw new Error(`[AESCrypto] invalid aes mode ${this.aesMode}`)}}};function vr(n){let e=n.byteLength,t=e&&new DataView(n.buffer).getUint8(e-1);return t?n.slice(0,e-t):n}var Ue=class{constructor(){h(this,"rcon",[0,1,2,4,8,16,32,64,128,27,54]);h(this,"subMix",[new Uint32Array(256),new Uint32Array(256),new Uint32Array(256),new Uint32Array(256)]);h(this,"invSubMix",[new Uint32Array(256),new Uint32Array(256),new Uint32Array(256),new Uint32Array(256)]);h(this,"sBox",new Uint32Array(256));h(this,"invSBox",new Uint32Array(256));h(this,"key",new Uint32Array(0));h(this,"ksRows",0);h(this,"keySize",0);h(this,"keySchedule");h(this,"invKeySchedule");this.initTable()}uint8ArrayToUint32Array_(e){let t=new DataView(e),r=new Uint32Array(4);for(let i=0;i<4;i++)r[i]=t.getUint32(i*4);return r}initTable(){let e=this.sBox,t=this.invSBox,r=this.subMix,i=r[0],s=r[1],a=r[2],u=r[3],o=this.invSubMix,l=o[0],d=o[1],c=o[2],f=o[3],x=new Uint32Array(256),m=0,y=0,g=0;for(g=0;g<256;g++)g<128?x[g]=g<<1:x[g]=g<<1^283;for(g=0;g<256;g++){let D=y^y<<1^y<<2^y<<3^y<<4;D=D>>>8^D&255^99,e[m]=D,t[D]=m;let S=x[m],b=x[S],A=x[b],I=x[D]*257^D*16843008;i[m]=I<<24|I>>>8,s[m]=I<<16|I>>>16,a[m]=I<<8|I>>>24,u[m]=I,I=A*16843009^b*65537^S*257^m*16843008,l[D]=I<<24|I>>>8,d[D]=I<<16|I>>>16,c[D]=I<<8|I>>>24,f[D]=I,m?(m=S^x[x[x[A^S]]],y^=x[x[y]]):m=y=1}}expandKey(e){let t=this.uint8ArrayToUint32Array_(e),r=!0,i=0;for(;i<t.length&&r;)r=t[i]===this.key[i],i++;if(r)return;this.key=t;let s=this.keySize=t.length;if(s!==4&&s!==6&&s!==8)throw new Error("Invalid aes key size="+s);let a=this.ksRows=(s+6+1)*4,u,o,l=this.keySchedule=new Uint32Array(a),d=this.invKeySchedule=new Uint32Array(a),c=this.sBox,f=this.rcon,x=this.invSubMix,m=x[0],y=x[1],g=x[2],D=x[3],S,b;for(u=0;u<a;u++){if(u<s){S=l[u]=t[u];continue}b=S,u%s===0?(b=b<<8|b>>>24,b=c[b>>>24]<<24|c[b>>>16&255]<<16|c[b>>>8&255]<<8|c[b&255],b^=f[u/s|0]<<24):s>6&&u%s===4&&(b=c[b>>>24]<<24|c[b>>>16&255]<<16|c[b>>>8&255]<<8|c[b&255]),l[u]=S=(l[u-s]^b)>>>0}for(o=0;o<a;o++)u=a-o,o&3?b=l[u]:b=l[u-4],o<4||u<=4?d[o]=b:d[o]=m[c[b>>>24]]^y[c[b>>>16&255]]^g[c[b>>>8&255]]^D[c[b&255]],d[o]=d[o]>>>0}networkToHostOrderSwap(e){return e<<24|(e&65280)<<8|(e&16711680)>>8|e>>>24}decrypt(e,t,r){let i=this.keySize+6,s=this.invKeySchedule,a=this.invSBox,u=this.invSubMix,o=u[0],l=u[1],d=u[2],c=u[3],f=this.uint8ArrayToUint32Array_(r),x=f[0],m=f[1],y=f[2],g=f[3],D=new Int32Array(e),S=new Int32Array(D.length),b,A,I,L,T,_,k,C,R,B,O,$,F,j,P=this.networkToHostOrderSwap;for(;t<D.length;){for(R=P(D[t]),B=P(D[t+1]),O=P(D[t+2]),$=P(D[t+3]),T=R^s[0],_=$^s[1],k=O^s[2],C=B^s[3],F=4,j=1;j<i;j++)b=o[T>>>24]^l[_>>16&255]^d[k>>8&255]^c[C&255]^s[F],A=o[_>>>24]^l[k>>16&255]^d[C>>8&255]^c[T&255]^s[F+1],I=o[k>>>24]^l[C>>16&255]^d[T>>8&255]^c[_&255]^s[F+2],L=o[C>>>24]^l[T>>16&255]^d[_>>8&255]^c[k&255]^s[F+3],T=b,_=A,k=I,C=L,F=F+4;b=a[T>>>24]<<24^a[_>>16&255]<<16^a[k>>8&255]<<8^a[C&255]^s[F],A=a[_>>>24]<<24^a[k>>16&255]<<16^a[C>>8&255]<<8^a[T&255]^s[F+1],I=a[k>>>24]<<24^a[C>>16&255]<<16^a[T>>8&255]<<8^a[_&255]^s[F+2],L=a[C>>>24]<<24^a[T>>16&255]<<16^a[_>>8&255]<<8^a[k&255]^s[F+3],S[t]=P(b^x),S[t+1]=P(L^m),S[t+2]=P(I^y),S[t+3]=P(A^g),x=R,m=B,y=O,g=$,t=t+4}return S.buffer}};var Le=class{constructor(e,t,r){h(this,"subtle");h(this,"key");h(this,"aesMode");this.subtle=e,this.key=t,this.aesMode=r}expandKey(){let e=An(this.aesMode);return this.subtle.importKey("raw",this.key,{name:e},!1,["encrypt","decrypt"])}};function An(n){switch(n){case 0:return"AES-CBC";case 1:return"AES-CTR";default:throw new Error(`[FastAESKey] invalid aes mode ${n}`)}}var En=16,me=class{constructor(e,{removePKCS7Padding:t=!0}={}){h(this,"logEnabled",!0);h(this,"removePKCS7Padding");h(this,"subtle",null);h(this,"softwareDecrypter",null);h(this,"key",null);h(this,"fastAesKey",null);h(this,"remainderData",null);h(this,"currentIV",null);h(this,"currentResult",null);h(this,"useSoftware");h(this,"enableSoftwareAES");if(this.enableSoftwareAES=e.enableSoftwareAES,this.removePKCS7Padding=t,t)try{let r=self.crypto;r&&(this.subtle=r.subtle||r.webkitSubtle)}catch{}this.useSoftware=!this.subtle}destroy(){this.subtle=null,this.softwareDecrypter=null,this.key=null,this.fastAesKey=null,this.remainderData=null,this.currentIV=null,this.currentResult=null}isSync(){return this.useSoftware}flush(){let{currentResult:e,remainderData:t}=this;if(!e||t)return this.reset(),null;let r=new Uint8Array(e);return this.reset(),this.removePKCS7Padding?vr(r):r}reset(){this.currentResult=null,this.currentIV=null,this.remainderData=null,this.softwareDecrypter&&(this.softwareDecrypter=null)}decrypt(e,t,r,i){return this.useSoftware?new Promise((s,a)=>{let u=ArrayBuffer.isView(e)?e:new Uint8Array(e);this.softwareDecrypt(u,t,r,i);let o=this.flush();o?s(o.buffer):a(new Error("[softwareDecrypt] Failed to decrypt data"))}):this.webCryptoDecrypt(new Uint8Array(e),t,r,i)}softwareDecrypt(e,t,r,i){let{currentIV:s,currentResult:a,remainderData:u}=this;if(i!==0||t.byteLength!==16)return Q.warn("SoftwareDecrypt: can only handle AES-128-CBC"),null;this.logOnce("JS AES decrypt"),u&&(e=q(u,e),this.remainderData=null);let o=this.getValidChunk(e);if(!o.length)return null;s&&(r=s);let l=this.softwareDecrypter;l||(l=this.softwareDecrypter=new Ue),l.expandKey(t);let d=a;return this.currentResult=l.decrypt(o.buffer,0,r),this.currentIV=o.slice(-16).buffer,d||null}webCryptoDecrypt(e,t,r,i){if(this.key!==t||!this.fastAesKey){if(!this.subtle)return Promise.resolve(this.onWebCryptoError(e,t,r,i));this.key=t,this.fastAesKey=new Le(this.subtle,t,i)}return this.fastAesKey.expandKey().then(s=>this.subtle?(this.logOnce("WebCrypto AES decrypt"),new Re(this.subtle,new Uint8Array(r),i).decrypt(e.buffer,s)):Promise.reject(new Error("web crypto not initialized"))).catch(s=>(Q.warn(`[decrypter]: WebCrypto Error, disable WebCrypto API, ${s.name}: ${s.message}`),this.onWebCryptoError(e,t,r,i)))}onWebCryptoError(e,t,r,i){let s=this.enableSoftwareAES;if(s){this.useSoftware=!0,this.logEnabled=!0,this.softwareDecrypt(e,t,r,i);let a=this.flush();if(a)return a.buffer}throw new Error("WebCrypto"+(s?" and softwareDecrypt":"")+": failed to decrypt data")}getValidChunk(e){let t=e,r=e.length-e.length%En;return r!==e.length&&(t=e.slice(0,r),this.remainderData=e.slice(r)),t}logOnce(e){this.logEnabled&&(Q.log(`[decrypter]: ${e}`),this.logEnabled=!1)}};var Dn=/\/emsg[-/]ID3/i,Tt=class{constructor(e,t){h(this,"remainderData",null);h(this,"timeOffset",0);h(this,"config");h(this,"videoTrack");h(this,"audioTrack");h(this,"id3Track");h(this,"txtTrack");this.config=t}resetTimeStamp(){}resetInitSegment(e,t,r,i){let s=this.videoTrack=ee("video",1),a=this.audioTrack=ee("audio",1),u=this.txtTrack=ee("text",1);if(this.id3Track=ee("id3",1),this.timeOffset=0,!e?.byteLength)return;let o=ze(e);if(o.video){let{id:l,timescale:d,codec:c,supplemental:f}=o.video;s.id=l,s.timescale=u.timescale=d,s.codec=c,s.supplemental=f}if(o.audio){let{id:l,timescale:d,codec:c}=o.audio;a.id=l,a.timescale=d,a.codec=c}u.id=Ye.text,s.sampleDuration=0,s.duration=a.duration=i}resetContiguity(){this.remainderData=null}static probe(e){return xr(e)}demux(e,t){this.timeOffset=t;let r=e,i=this.videoTrack,s=this.txtTrack;if(this.config.progressive){this.remainderData&&(r=q(this.remainderData,e));let u=gr(r);this.remainderData=u.remainder,i.samples=u.valid||new Uint8Array}else i.samples=r;let a=this.extractID3Track(i,t);return s.samples=ct(t,i),{videoTrack:i,audioTrack:this.audioTrack,id3Track:a,textTrack:this.txtTrack}}flush(){let e=this.timeOffset,t=this.videoTrack,r=this.txtTrack;t.samples=this.remainderData||new Uint8Array,this.remainderData=null;let i=this.extractID3Track(t,this.timeOffset);return r.samples=ct(e,t),{videoTrack:t,audioTrack:ee(),id3Track:i,textTrack:ee()}}extractID3Track(e,t){let r=this.id3Track;if(e.samples.length){let i=w(e.samples,["emsg"]);i&&i.forEach(s=>{let a=Tr(s);if(Dn.test(a.schemeIdUri)){let u=Ir(a,t),o=a.eventDuration===4294967295?Number.POSITIVE_INFINITY:a.eventDuration/a.timeScale;o<=.001&&(o=Number.POSITIVE_INFINITY);let l=a.payload;r.samples.push({data:l,len:l.byteLength,dts:u,pts:u,type:"https://aomedia.org/emsg/ID3",duration:o})}else if(this.config.enableEmsgKLVMetadata&&a.schemeIdUri.startsWith("urn:misb:KLV:bin:1910.1")){let u=Ir(a,t);r.samples.push({data:a.payload,len:a.payload.byteLength,dts:u,pts:u,type:"urn:misb:KLV:bin:1910.1",duration:Number.POSITIVE_INFINITY})}})}return r}demuxSampleAes(e,t,r){return Promise.reject(new Error("The MP4 demuxer does not support SAMPLE-AES decryption"))}destroy(){this.config=null,this.remainderData=null,this.videoTrack=this.audioTrack=this.id3Track=this.txtTrack=void 0}};function Ir(n,e){return Number.isFinite(n.presentationTime)?n.presentationTime/n.timeScale:e+n.presentationTimeDelta/n.timeScale}var Rr=Tt;var St=class{constructor(e,t,r){h(this,"keyData");h(this,"decrypter");this.keyData=r,this.decrypter=new me(t,{removePKCS7Padding:!1})}decryptBuffer(e){return this.decrypter.decrypt(e,this.keyData.key.buffer,this.keyData.iv.buffer,0)}decryptAacSample(e,t,r){let i=e[t].unit;if(i.length<=16)return;let s=i.subarray(16,i.length-i.length%16),a=s.buffer.slice(s.byteOffset,s.byteOffset+s.length);this.decryptBuffer(a).then(u=>{let o=new Uint8Array(u);i.set(o,16),this.decrypter.isSync()||this.decryptAacSamples(e,t+1,r)}).catch(r)}decryptAacSamples(e,t,r){for(;;t++){if(t>=e.length){r();return}if(!(e[t].unit.length<32)&&(this.decryptAacSample(e,t,r),!this.decrypter.isSync()))return}}getAvcEncryptedData(e){let t=Math.floor((e.length-48)/160)*16+16,r=new Int8Array(t),i=0;for(let s=32;s<e.length-16;s+=160,i+=16)r.set(e.subarray(s,s+16),i);return r}getAvcDecryptedUnit(e,t){let r=new Uint8Array(t),i=0;for(let s=32;s<e.length-16;s+=160,i+=16)e.set(r.subarray(i,i+16),s);return e}decryptAvcSample(e,t,r,i,s){let a=mt(s.data),u=this.getAvcEncryptedData(a);this.decryptBuffer(u.buffer).then(o=>{s.data=this.getAvcDecryptedUnit(a,o),this.decrypter.isSync()||this.decryptAvcSamples(e,t,r+1,i)}).catch(i)}decryptAvcSamples(e,t,r,i){if(e instanceof Uint8Array)throw new Error("Cannot decrypt samples of type Uint8Array");for(;;t++,r=0){if(t>=e.length){i();return}let s=e[t].units;for(;!(r>=s.length);r++){let a=s[r];if(!(a.data.length<=48||a.type!==1&&a.type!==5)&&(this.decryptAvcSample(e,t,r,i,a),!this.decrypter.isSync()))return}}}},Ur=St;var At=class{constructor(){h(this,"VideoSample",null)}createVideoSample(e,t,r){return{key:e,frame:!1,pts:t,dts:r,units:[],length:0}}getLastNalUnit(e){let t=this.VideoSample,r;if((!t||t.units.length===0)&&(t=e[e.length-1]),t?.units){let i=t.units;r=i[i.length-1]}return r}pushAccessUnit(e,t){if(e.units.length&&e.frame){if(e.pts===void 0){let r=t.samples,i=r.length;if(i){let s=r[i-1];e.pts=s.pts,e.dts=s.dts}else{t.dropped++;return}}t.samples.push(e)}}parseNALu(e,t,r){let i=t.byteLength,s=e.naluState||0,a=s,u=[],o=0,l,d,c,f=-1,x=0;for(s===-1&&(f=0,x=this.getNALuType(t,0),s=0,o=1);o<i;){if(l=t[o++],!s){s=l?0:1;continue}if(s===1){s=l?0:2;continue}if(!l)s=3;else if(l===1){if(d=o-s-1,f>=0){let m={data:t.subarray(f,d),type:x};u.push(m)}else{let m=this.getLastNalUnit(e.samples);m&&(a&&o<=4-a&&m.state&&(m.data=m.data.subarray(0,m.data.byteLength-a)),d>0&&(m.data=q(m.data,t.subarray(0,d)),m.state=0))}o<i?(c=this.getNALuType(t,o),f=o,x=c,s=0):s=-1}else s=0}if(f>=0&&s>=0){let m={data:t.subarray(f,i),type:x,state:s};u.push(m)}if(u.length===0){let m=this.getLastNalUnit(e.samples);m&&(m.data=q(m.data,t))}return e.naluState=s,u}},Et=At;var Dt=class{constructor(e){h(this,"data");h(this,"bytesAvailable");h(this,"word");h(this,"bitsAvailable");this.data=e,this.bytesAvailable=e.byteLength,this.word=0,this.bitsAvailable=0}loadWord(){let e=this.data,t=this.bytesAvailable,r=e.byteLength-t,i=new Uint8Array(4),s=Math.min(4,t);if(s===0)throw new Error("no bytes available");i.set(e.subarray(r,r+s)),this.word=new DataView(i.buffer).getUint32(0),this.bitsAvailable=s*8,this.bytesAvailable-=s}skipBits(e){let t;e=Math.min(e,this.bytesAvailable*8+this.bitsAvailable),this.bitsAvailable>e?(this.word<<=e,this.bitsAvailable-=e):(e-=this.bitsAvailable,t=e>>3,e-=t<<3,this.bytesAvailable-=t,this.loadWord(),this.word<<=e,this.bitsAvailable-=e)}readBits(e){let t=Math.min(this.bitsAvailable,e),r=this.word>>>32-t;if(e>32&&Q.error("Cannot read more than 32 bits at a time"),this.bitsAvailable-=t,this.bitsAvailable>0)this.word<<=t;else if(this.bytesAvailable>0)this.loadWord();else throw new Error("no bits available");return t=e-t,t>0&&this.bitsAvailable?r<<t|this.readBits(t):r}skipLZ(){let e;for(e=0;e<this.bitsAvailable;++e)if((this.word&2147483648>>>e)!==0)return this.word<<=e,this.bitsAvailable-=e,e;return this.loadWord(),e+this.skipLZ()}skipUEG(){this.skipBits(1+this.skipLZ())}skipEG(){this.skipBits(1+this.skipLZ())}readUEG(){let e=this.skipLZ();return this.readBits(e+1)-1}readEG(){let e=this.readUEG();return 1&e?1+e>>>1:-1*(e>>>1)}readBoolean(){return this.readBits(1)===1}readUByte(){return this.readBits(8)}readUShort(){return this.readBits(16)}readUInt(){return this.readBits(32)}},Qe=Dt;var _t=class extends Et{parsePES(e,t,r,i){let s=this.parseNALu(e,r.data,i),a=this.VideoSample,u,o=!1;r.data=null,a&&s.length&&!e.audFound&&(this.pushAccessUnit(a,e),a=this.VideoSample=this.createVideoSample(!1,r.pts,r.dts)),s.forEach(l=>{switch(l.type){case 1:{let d=!1;u=!0;let c=l.data;if(o&&c.length>4){let f=this.readSliceType(c);(f===2||f===4||f===7||f===9)&&(d=!0)}d&&a?.frame&&!a.key&&(this.pushAccessUnit(a,e),a=this.VideoSample=null),a||(a=this.VideoSample=this.createVideoSample(!0,r.pts,r.dts)),a.frame=!0,a.key=d;break}case 5:u=!0,a?.frame&&!a.key&&(this.pushAccessUnit(a,e),a=this.VideoSample=null),a||(a=this.VideoSample=this.createVideoSample(!0,r.pts,r.dts)),a.key=!0,a.frame=!0;break;case 6:{u=!0,je(l.data,1,r.pts,t.samples);break}case 7:{u=!0,o=!0;let d=l.data,c=this.readSPS(d);if(!e.sps||e.width!==c.width||e.height!==c.height||e.pixelRatio?.[0]!==c.pixelRatio[0]||e.pixelRatio?.[1]!==c.pixelRatio[1]){e.width=c.width,e.height=c.height,e.pixelRatio=c.pixelRatio,e.sps=[d];let f=d.subarray(1,4),x="avc1.";for(let m=0;m<3;m++){let y=f[m].toString(16);y.length<2&&(y="0"+y),x+=y}e.codec=x}break}case 8:u=!0,e.pps=[l.data];break;case 9:u=!0,e.audFound=!0,a?.frame&&(this.pushAccessUnit(a,e),a=null),a||(a=this.VideoSample=this.createVideoSample(!1,r.pts,r.dts));break;case 12:u=!0;break;default:u=!1;break}a&&u&&a.units.push(l)}),i&&a&&(this.pushAccessUnit(a,e),this.VideoSample=null)}getNALuType(e,t){return e[t]&31}readSliceType(e){let t=new Qe(e);return t.readUByte(),t.readUEG(),t.readUEG()}skipScalingList(e,t){let r=8,i=8,s;for(let a=0;a<e;a++)i!==0&&(s=t.readEG(),i=(r+s+256)%256),r=i===0?r:i}readSPS(e){let t=new Qe(e),r=0,i=0,s=0,a=0,u,o,l,d=t.readUByte.bind(t),c=t.readBits.bind(t),f=t.readUEG.bind(t),x=t.readBoolean.bind(t),m=t.skipBits.bind(t),y=t.skipEG.bind(t),g=t.skipUEG.bind(t),D=this.skipScalingList.bind(this);d();let S=d();if(c(5),m(3),d(),g(),S===100||S===110||S===122||S===244||S===44||S===83||S===86||S===118||S===128){let _=f();if(_===3&&m(1),g(),g(),m(1),x())for(o=_!==3?8:12,l=0;l<o;l++)x()&&(l<6?D(16,t):D(64,t))}g();let b=f();if(b===0)f();else if(b===1)for(m(1),y(),y(),u=f(),l=0;l<u;l++)y();g(),m(1);let A=f(),I=f(),L=c(1);L===0&&m(1),m(1),x()&&(r=f(),i=f(),s=f(),a=f());let T=[1,1];if(x()&&x())switch(d()){case 1:T=[1,1];break;case 2:T=[12,11];break;case 3:T=[10,11];break;case 4:T=[16,11];break;case 5:T=[40,33];break;case 6:T=[24,11];break;case 7:T=[20,11];break;case 8:T=[32,11];break;case 9:T=[80,33];break;case 10:T=[18,11];break;case 11:T=[15,11];break;case 12:T=[64,33];break;case 13:T=[160,99];break;case 14:T=[4,3];break;case 15:T=[3,2];break;case 16:T=[2,1];break;case 255:{T=[d()<<8|d(),d()<<8|d()];break}}return{width:Math.ceil((A+1)*16-r*2-i*2),height:(2-L)*(I+1)*16-(L?2:4)*(s+a),pixelRatio:T}}},Lr=_t;var z=188,It=class n{constructor(e,t,r,i){h(this,"logger");h(this,"observer");h(this,"config");h(this,"typeSupported");h(this,"sampleAes",null);h(this,"pmtParsed",!1);h(this,"audioCodec");h(this,"videoCodec");h(this,"_pmtId",-1);h(this,"_videoTrack");h(this,"_audioTrack");h(this,"_id3Track");h(this,"_txtTrack");h(this,"aacOverFlow",null);h(this,"remainderData",null);h(this,"videoParser");this.observer=e,this.config=t,this.typeSupported=r,this.logger=i,this.videoParser=null}static probe(e,t){let r=n.syncOffset(e);return r>0&&t.warn(`MPEG2-TS detected but first sync word found @ offset ${r}`),r!==-1}static syncOffset(e){let t=e.length,r=Math.min(z*5,t-z)+1,i=0;for(;i<r;){let s=!1,a=-1,u=0;for(let o=i;o<t;o+=z)if(e[o]===71&&(t-o===z||e[o+z]===71)){if(u++,a===-1&&(a=o,a!==0&&(r=Math.min(a+z*99,e.length-z)+1)),s||(s=Rt(e,o)===0),s&&u>1&&(a===0&&u>2||o+z>r))return a}else{if(u)return-1;break}i++}return-1}static createTrack(e,t){return{container:e==="video"||e==="audio"?"video/mp2t":void 0,type:e,id:Ye[e],pid:-1,inputTimeScale:9e4,sequenceNumber:0,samples:[],dropped:0,duration:e==="audio"?t:void 0}}resetInitSegment(e,t,r,i){this.pmtParsed=!1,this._pmtId=-1,this._videoTrack=n.createTrack("video"),this._videoTrack.duration=i,this._audioTrack=n.createTrack("audio",i),this._id3Track=n.createTrack("id3"),this._txtTrack=n.createTrack("text"),this._audioTrack.segmentCodec="aac",this.videoParser=null,this.aacOverFlow=null,this.remainderData=null,this.audioCodec=t,this.videoCodec=r}resetTimeStamp(){}resetContiguity(){let{_audioTrack:e,_videoTrack:t,_id3Track:r}=this;e&&(e.pesData=null),t&&(t.pesData=null),r&&(r.pesData=null),this.aacOverFlow=null,this.remainderData=null}demux(e,t,r=!1,i=!1){r||(this.sampleAes=null);let s,a=this._videoTrack,u=this._audioTrack,o=this._id3Track,l=this._txtTrack,d=a.pid,c=a.pesData,f=u.pid,x=o.pid,m=u.pesData,y=o.pesData,g=null,D=this.pmtParsed,S=this._pmtId,b=e.length;if(this.remainderData&&(e=q(this.remainderData,e),b=e.length,this.remainderData=null),b<z&&!i)return this.remainderData=e,{audioTrack:u,videoTrack:a,id3Track:o,textTrack:l};let A=Math.max(0,n.syncOffset(e));b-=(b-A)%z,b<e.byteLength&&!i&&(this.remainderData=new Uint8Array(e.buffer,b,e.buffer.byteLength-b));let I=0;for(let T=A;T<b;T+=z)if(e[T]===71){let _=!!(e[T+1]&64),k=Rt(e,T),C=(e[T+3]&48)>>4,R;if(C>1){if(R=T+5+e[T+4],R===T+z)continue}else R=T+4;switch(k){case d:_&&(c&&(s=ge(c,this.logger))&&(this.readyVideoParser(a.segmentCodec),this.videoParser!==null&&this.videoParser.parsePES(a,l,s,!1)),c={data:[],size:0}),c&&(c.data.push(e.subarray(R,T+z)),c.size+=T+z-R);break;case f:if(_){if(m&&(s=ge(m,this.logger)))switch(u.segmentCodec){case"aac":this.parseAACPES(u,s);break;case"mp3":this.parseMPEGPES(u,s);break;case"ac3":break}m={data:[],size:0}}m&&(m.data.push(e.subarray(R,T+z)),m.size+=T+z-R);break;case x:_&&(y&&(s=ge(y,this.logger))&&this.parseID3PES(o,s),y={data:[],size:0}),y&&(y.data.push(e.subarray(R,T+z)),y.size+=T+z-R);break;case 0:_&&(R+=e[R]+1),S=this._pmtId=_n(e,R);break;case S:{_&&(R+=e[R]+1);let B=vn(e,R,this.typeSupported,r,this.observer,this.logger);d=B.videoPid,d>0&&(a.pid=d,a.segmentCodec=B.segmentVideoCodec),f=B.audioPid,f>0&&(u.pid=f,u.segmentCodec=B.segmentAudioCodec),x=B.id3Pid,x>0&&(o.pid=x),g!==null&&!D&&(this.logger.warn(`MPEG-TS PMT found at ${T} after unknown PID '${g}'. Backtracking to sync byte @${A} to parse all TS packets.`),g=null,T=A-188),D=this.pmtParsed=!0;break}case 17:case 8191:break;default:g=k;break}}else I++;I>0&&Je(this.observer,new Error(`Found ${I} TS packet/s that do not start with 0x47`),void 0,this.logger),a.pesData=c,u.pesData=m,o.pesData=y;let L={audioTrack:u,videoTrack:a,id3Track:o,textTrack:l};return i&&this.extractRemainingSamples(L),L}flush(){let{remainderData:e}=this;this.remainderData=null;let t;return e?t=this.demux(e,-1,!1,!0):t={videoTrack:this._videoTrack,audioTrack:this._audioTrack,id3Track:this._id3Track,textTrack:this._txtTrack},this.extractRemainingSamples(t),this.sampleAes?this.decrypt(t,this.sampleAes):t}extractRemainingSamples(e){let{audioTrack:t,videoTrack:r,id3Track:i,textTrack:s}=e,a=r.pesData,u=t.pesData,o=i.pesData,l;if(a&&(l=ge(a,this.logger))?(this.readyVideoParser(r.segmentCodec),this.videoParser!==null&&(this.videoParser.parsePES(r,s,l,!0),r.pesData=null)):r.pesData=a,u&&(l=ge(u,this.logger))){switch(t.segmentCodec){case"aac":this.parseAACPES(t,l);break;case"mp3":this.parseMPEGPES(t,l);break;case"ac3":break}t.pesData=null}else u?.size&&this.logger.log("last AAC PES packet truncated,might overlap between fragments"),t.pesData=u;o&&(l=ge(o,this.logger))?(this.parseID3PES(i,l),i.pesData=null):i.pesData=o}demuxSampleAes(e,t,r){let i=this.demux(e,r,!0,!this.config.progressive),s=this.sampleAes=new Ur(this.observer,this.config,t);return this.decrypt(i,s)}readyVideoParser(e){this.videoParser===null&&e==="avc"&&(this.videoParser=new Lr)}decrypt(e,t){return new Promise(r=>{let{audioTrack:i,videoTrack:s}=e;i.samples&&i.segmentCodec==="aac"?t.decryptAacSamples(i.samples,0,()=>{s.samples?t.decryptAvcSamples(s.samples,0,0,()=>{r(e)}):r(e)}):s.samples&&t.decryptAvcSamples(s.samples,0,0,()=>{r(e)})})}destroy(){this.observer&&this.observer.removeAllListeners(),this.config=this.logger=this.observer=null,this.aacOverFlow=this.videoParser=this.remainderData=this.sampleAes=null,this._videoTrack=this._audioTrack=this._id3Track=this._txtTrack=void 0}parseAACPES(e,t){let r=0,i=this.aacOverFlow,s=t.data;if(i){this.aacOverFlow=null;let c=i.missing,f=i.sample.unit.byteLength;if(c===-1)s=q(i.sample.unit,s);else{let x=f-c;i.sample.unit.set(s.subarray(0,c),x),e.samples.push(i.sample),r=i.missing}}let a,u;for(a=r,u=s.length;a<u-1&&!De(s,a);a++);if(a!==r){let c,f=a<u-1;if(f?c=`AAC PES did not start with ADTS header,offset:${a}`:c="No ADTS header found in AAC PES",Je(this.observer,new Error(c),f,this.logger),!f)return}Ne(e,this.observer,s,a,this.audioCodec);let o;if(t.pts!==void 0)o=t.pts;else if(i){let c=ot(e.samplerate);o=i.sample.pts+c}else{this.logger.warn("[tsdemuxer]: AAC PES unknown PTS");return}let l=0,d;for(;a<u;)if(d=Ve(e,s,a,o,l),a+=d.length,d.missing){this.aacOverFlow=d;break}else for(l++;a<u-1&&!De(s,a);a++);}parseMPEGPES(e,t){let r=t.data,i=r.length,s=0,a=0,u=t.pts;if(u===void 0){this.logger.warn("[tsdemuxer]: MPEG PES unknown PTS");return}for(;a<i;)if(xt(r,a)){let o=Xe(e,r,a,u,s);if(o)a+=o.length,s++;else break}else a++}parseAC3PES(e,t){}parseID3PES(e,t){if(t.pts===void 0){this.logger.warn("[tsdemuxer]: ID3 PES unknown PTS");return}let r=Object.assign({},t,{type:this._videoTrack?"https://aomedia.org/emsg/ID3":"org.id3",duration:Number.POSITIVE_INFINITY});e.samples.push(r)}};function Rt(n,e){return((n[e+1]&31)<<8)+n[e+2]}function _n(n,e){return(n[e+10]&31)<<8|n[e+11]}function vn(n,e,t,r,i,s){let a={audioPid:-1,videoPid:-1,id3Pid:-1,segmentVideoCodec:"avc",segmentAudioCodec:"aac"},u=(n[e+1]&15)<<8|n[e+2],o=e+3+u-4,l=(n[e+10]&15)<<8|n[e+11];for(e+=12+l;e<o;){let d=Rt(n,e),c=(n[e+3]&15)<<8|n[e+4];switch(n[e]){case 207:if(!r){vt("ADTS AAC",s);break}case 15:a.audioPid===-1&&(a.audioPid=d);break;case 21:a.id3Pid===-1&&(a.id3Pid=d);break;case 219:if(!r){vt("H.264",s);break}case 27:a.videoPid===-1&&(a.videoPid=d);break;case 3:case 4:!t.mpeg&&!t.mp3?s.log("MPEG audio found, not supported in this browser"):a.audioPid===-1&&(a.audioPid=d,a.segmentAudioCodec="mp3");break;case 193:if(!r){vt("AC-3",s);break}case 129:s.warn("AC-3 in M2TS support not included in build");break;case 6:if(a.audioPid===-1&&c>0){let f=e+5,x=c;for(;x>2;){switch(n[f]){case 106:s.warn("AC-3 in M2TS support not included in build");break}let y=n[f+1]+2;f+=y,x-=y}}break;case 194:case 135:return Je(i,new Error("Unsupported EC-3 in M2TS found"),void 0,s),a;case 36:return Je(i,new Error("Unsupported HEVC in M2TS found"),void 0,s),a;default:break}e+=c+5}return a}function Je(n,e,t,r){r.warn(`parsing error: ${e.message}`),n.emit("hlsError","hlsError",{type:"mediaError",details:"fragParsingError",fatal:!1,levelRetry:t,error:e,reason:e.message})}function vt(n,e){e.log(`${n} with AES-128-CBC encryption found in unencrypted stream`)}function ge(n,e){let t=0,r,i,s,a,u,o=n.data;if(!n||n.size===0)return null;for(;o[0].length<19&&o.length>1;)o[0]=q(o[0],o[1]),o.splice(1,1);if(r=o[0],(r[0]<<16)+(r[1]<<8)+r[2]===1){if(i=(r[4]<<8)+r[5],i&&i>n.size-6)return null;let d=r[7];d&192&&(a=(r[9]&14)*536870912+(r[10]&255)*4194304+(r[11]&254)*16384+(r[12]&255)*128+(r[13]&254)/2,d&64?(u=(r[14]&14)*536870912+(r[15]&255)*4194304+(r[16]&254)*16384+(r[17]&255)*128+(r[18]&254)/2,a-u>60*9e4&&(e.warn(`${Math.round((a-u)/9e4)}s delta between PTS and DTS, align them`),a=u)):u=a),s=r[8];let c=s+9;if(n.size<=c)return null;n.size-=c;let f=new Uint8Array(n.size);for(let x=0,m=o.length;x<m;x++){r=o[x];let y=r.byteLength;if(c)if(c>y){c-=y;continue}else r=r.subarray(c),y-=c,c=0;f.set(r,t),t+=y}return i&&(i-=s+3),{data:f,pts:a,dts:u,len:i}}return null}var Pr=It;var Ut=class{static getSilentFrame(e,t){switch(e){case"mp4a.40.2":if(t===1)return new Uint8Array([0,200,0,128,35,128]);if(t===2)return new Uint8Array([33,0,73,144,2,25,0,35,128]);if(t===3)return new Uint8Array([0,200,0,128,32,132,1,38,64,8,100,0,142]);if(t===4)return new Uint8Array([0,200,0,128,32,132,1,38,64,8,100,0,128,44,128,8,2,56]);if(t===5)return new Uint8Array([0,200,0,128,32,132,1,38,64,8,100,0,130,48,4,153,0,33,144,2,56]);if(t===6)return new Uint8Array([0,200,0,128,32,132,1,38,64,8,100,0,130,48,4,153,0,33,144,2,0,178,0,32,8,224]);break;default:if(t===1)return new Uint8Array([1,64,34,128,163,78,230,128,186,8,0,0,0,28,6,241,193,10,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,94]);if(t===2)return new Uint8Array([1,64,34,128,163,94,230,128,186,8,0,0,0,0,149,0,6,241,161,10,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,94]);if(t===3)return new Uint8Array([1,64,34,128,163,94,230,128,186,8,0,0,0,0,149,0,6,241,161,10,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,90,94]);break}}},Cr=Ut;var de=Math.pow(2,32)-1,p=class p{static init(){p.types={avc1:[],avcC:[],hvc1:[],hvcC:[],btrt:[],dinf:[],dref:[],esds:[],ftyp:[],hdlr:[],mdat:[],mdhd:[],mdia:[],mfhd:[],minf:[],moof:[],moov:[],mp4a:[],".mp3":[],dac3:[],"ac-3":[],mvex:[],mvhd:[],pasp:[],sdtp:[],stbl:[],stco:[],stsc:[],stsd:[],stsz:[],stts:[],tfdt:[],tfhd:[],traf:[],trak:[],trun:[],trex:[],tkhd:[],vmhd:[],smhd:[]};let e;for(e in p.types)p.types.hasOwnProperty(e)&&(p.types[e]=[e.charCodeAt(0),e.charCodeAt(1),e.charCodeAt(2),e.charCodeAt(3)]);let t=new Uint8Array([0,0,0,0,0,0,0,0,118,105,100,101,0,0,0,0,0,0,0,0,0,0,0,0,86,105,100,101,111,72,97,110,100,108,101,114,0]),r=new Uint8Array([0,0,0,0,0,0,0,0,115,111,117,110,0,0,0,0,0,0,0,0,0,0,0,0,83,111,117,110,100,72,97,110,100,108,101,114,0]);p.HDLR_TYPES={video:t,audio:r};let i=new Uint8Array([0,0,0,0,0,0,0,1,0,0,0,12,117,114,108,32,0,0,0,1]),s=new Uint8Array([0,0,0,0,0,0,0,0]);p.STTS=p.STSC=p.STCO=s,p.STSZ=new Uint8Array([0,0,0,0,0,0,0,0,0,0,0,0]),p.VMHD=new Uint8Array([0,0,0,1,0,0,0,0,0,0,0,0]),p.SMHD=new Uint8Array([0,0,0,0,0,0,0,0]),p.STSD=new Uint8Array([0,0,0,0,0,0,0,1]);let a=new Uint8Array([105,115,111,109]),u=new Uint8Array([97,118,99,49]),o=new Uint8Array([0,0,0,1]);p.FTYP=p.box(p.types.ftyp,a,o,a,u),p.DINF=p.box(p.types.dinf,p.box(p.types.dref,i))}static box(e,...t){let r=8,i=t.length,s=i;for(;i--;)r+=t[i].byteLength;let a=new Uint8Array(r);for(a[0]=r>>24&255,a[1]=r>>16&255,a[2]=r>>8&255,a[3]=r&255,a.set(e,4),i=0,r=8;i<s;i++)a.set(t[i],r),r+=t[i].byteLength;return a}static hdlr(e){return p.box(p.types.hdlr,p.HDLR_TYPES[e])}static mdat(e){return p.box(p.types.mdat,e)}static mdhd(e,t){t*=e;let r=Math.floor(t/(de+1)),i=Math.floor(t%(de+1));return p.box(p.types.mdhd,new Uint8Array([1,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,3,e>>24&255,e>>16&255,e>>8&255,e&255,r>>24,r>>16&255,r>>8&255,r&255,i>>24,i>>16&255,i>>8&255,i&255,85,196,0,0]))}static mdia(e){return p.box(p.types.mdia,p.mdhd(e.timescale||0,e.duration||0),p.hdlr(e.type),p.minf(e))}static mfhd(e){return p.box(p.types.mfhd,new Uint8Array([0,0,0,0,e>>24,e>>16&255,e>>8&255,e&255]))}static minf(e){return e.type==="audio"?p.box(p.types.minf,p.box(p.types.smhd,p.SMHD),p.DINF,p.stbl(e)):p.box(p.types.minf,p.box(p.types.vmhd,p.VMHD),p.DINF,p.stbl(e))}static moof(e,t,r){return p.box(p.types.moof,p.mfhd(e),p.traf(r,t))}static moov(e){let t=e.length,r=[];for(;t--;)r[t]=p.trak(e[t]);return p.box.apply(null,[p.types.moov,p.mvhd(e[0].timescale||0,e[0].duration||0)].concat(r).concat(p.mvex(e)))}static mvex(e){let t=e.length,r=[];for(;t--;)r[t]=p.trex(e[t]);return p.box.apply(null,[p.types.mvex,...r])}static mvhd(e,t){t*=e;let r=Math.floor(t/(de+1)),i=Math.floor(t%(de+1)),s=new Uint8Array([1,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,3,e>>24&255,e>>16&255,e>>8&255,e&255,r>>24,r>>16&255,r>>8&255,r&255,i>>24,i>>16&255,i>>8&255,i&255,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,64,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,255,255,255,255]);return p.box(p.types.mvhd,s)}static sdtp(e){let t=e.samples||[],r=new Uint8Array(4+t.length),i,s;for(i=0;i<t.length;i++)s=t[i].flags,r[i+4]=s.dependsOn<<4|s.isDependedOn<<2|s.hasRedundancy;return p.box(p.types.sdtp,r)}static stbl(e){return p.box(p.types.stbl,p.stsd(e),p.box(p.types.stts,p.STTS),p.box(p.types.stsc,p.STSC),p.box(p.types.stsz,p.STSZ),p.box(p.types.stco,p.STCO))}static avc1(e){let t=[],r=[],i,s,a;for(i=0;i<e.sps.length;i++)s=e.sps[i],a=s.byteLength,t.push(a>>>8&255),t.push(a&255),t=t.concat(Array.prototype.slice.call(s));for(i=0;i<e.pps.length;i++)s=e.pps[i],a=s.byteLength,r.push(a>>>8&255),r.push(a&255),r=r.concat(Array.prototype.slice.call(s));let u=p.box(p.types.avcC,new Uint8Array([1,t[3],t[4],t[5],255,224|e.sps.length].concat(t).concat([e.pps.length]).concat(r))),o=e.width,l=e.height,d=e.pixelRatio[0],c=e.pixelRatio[1];return p.box(p.types.avc1,new Uint8Array([0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,o>>8&255,o&255,l>>8&255,l&255,0,72,0,0,0,72,0,0,0,0,0,0,0,1,18,100,97,105,108,121,109,111,116,105,111,110,47,104,108,115,46,106,115,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,17,17]),u,p.box(p.types.btrt,new Uint8Array([0,28,156,128,0,45,198,192,0,45,198,192])),p.box(p.types.pasp,new Uint8Array([d>>24,d>>16&255,d>>8&255,d&255,c>>24,c>>16&255,c>>8&255,c&255])))}static esds(e){let t=e.config;return new Uint8Array([0,0,0,0,3,25,0,1,0,4,17,64,21,0,0,0,0,0,0,0,0,0,0,0,5,2,...t,6,1,2])}static audioStsd(e){let t=e.samplerate||0;return new Uint8Array([0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,e.channelCount||0,0,16,0,0,0,0,t>>8&255,t&255,0,0])}static mp4a(e){return p.box(p.types.mp4a,p.audioStsd(e),p.box(p.types.esds,p.esds(e)))}static mp3(e){return p.box(p.types[".mp3"],p.audioStsd(e))}static ac3(e){return p.box(p.types["ac-3"],p.audioStsd(e),p.box(p.types.dac3,e.config))}static stsd(e){let{segmentCodec:t}=e;if(e.type==="audio"){if(t==="aac")return p.box(p.types.stsd,p.STSD,p.mp4a(e));if(t==="mp3"&&e.codec==="mp3")return p.box(p.types.stsd,p.STSD,p.mp3(e))}else if(e.pps&&e.sps){if(t==="avc")return p.box(p.types.stsd,p.STSD,p.avc1(e))}else throw new Error("video track missing pps or sps");throw new Error(`unsupported ${e.type} segment codec (${t}/${e.codec})`)}static tkhd(e){let t=e.id,r=(e.duration||0)*(e.timescale||0),i=e.width||0,s=e.height||0,a=Math.floor(r/(de+1)),u=Math.floor(r%(de+1));return p.box(p.types.tkhd,new Uint8Array([1,0,0,7,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,3,t>>24&255,t>>16&255,t>>8&255,t&255,0,0,0,0,a>>24,a>>16&255,a>>8&255,a&255,u>>24,u>>16&255,u>>8&255,u&255,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,64,0,0,0,i>>8&255,i&255,0,0,s>>8&255,s&255,0,0]))}static traf(e,t){let r=p.sdtp(e),i=e.id,s=Math.floor(t/(de+1)),a=Math.floor(t%(de+1));return p.box(p.types.traf,p.box(p.types.tfhd,new Uint8Array([0,0,0,0,i>>24,i>>16&255,i>>8&255,i&255])),p.box(p.types.tfdt,new Uint8Array([1,0,0,0,s>>24,s>>16&255,s>>8&255,s&255,a>>24,a>>16&255,a>>8&255,a&255])),p.trun(e,r.length+16+20+8+16+8+8),r)}static trak(e){return e.duration=e.duration||4294967295,p.box(p.types.trak,p.tkhd(e),p.mdia(e))}static trex(e){let t=e.id;return p.box(p.types.trex,new Uint8Array([0,0,0,0,t>>24,t>>16&255,t>>8&255,t&255,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,1]))}static trun(e,t){let r=e.samples||[],i=r.length,s=12+16*i,a=new Uint8Array(s),u,o,l,d,c,f;for(t+=8+s,a.set([e.type==="video"?1:0,0,15,1,i>>>24&255,i>>>16&255,i>>>8&255,i&255,t>>>24&255,t>>>16&255,t>>>8&255,t&255],0),u=0;u<i;u++)o=r[u],l=o.duration,d=o.size,c=o.flags,f=o.cts,a.set([l>>>24&255,l>>>16&255,l>>>8&255,l&255,d>>>24&255,d>>>16&255,d>>>8&255,d&255,c.isLeading<<2|c.dependsOn,c.isDependedOn<<6|c.hasRedundancy<<4|c.paddingValue<<1|c.isNonSync,c.degradPrio&61440,c.degradPrio&15,f>>>24&255,f>>>16&255,f>>>8&255,f&255],12+16*u);return p.box(p.types.trun,a)}static initSegment(e){p.types||p.init();let t=p.moov(e);return q(p.FTYP,t)}static hvc1(e){return new Uint8Array}};h(p,"types"),h(p,"HDLR_TYPES"),h(p,"STTS"),h(p,"STSC"),h(p,"STCO"),h(p,"STSZ"),h(p,"VMHD"),h(p,"SMHD"),h(p,"STSD"),h(p,"FTYP"),h(p,"DINF");var Lt=p,pe=Lt;function In(n,e,t=1,r=!1){let i=n*e*t;return r?Math.round(i):i}function be(n,e=!1){return In(n,1e3,1/9e4,e)}function Pt(n){let{baseTime:e,timescale:t,trackId:r}=n;return`${e/t} (${e}/${t}) trackId: ${r}`}var Un=10*1e3,Ln=1024,Pn=1152,Cn=1536,Te=null,Ct=null;function kr(n,e,t,r){return{duration:e,size:t,cts:r,flags:{isLeading:0,isDependedOn:0,hasRedundancy:0,degradPrio:0,dependsOn:n?2:1,isNonSync:n?0:1}}}var Pe=class extends ye{constructor(t,r,i,s){super("mp4-remuxer",s);h(this,"observer");h(this,"config");h(this,"typeSupported");h(this,"ISGenerated",!1);h(this,"_initPTS",null);h(this,"_initDTS",null);h(this,"nextVideoTs",null);h(this,"nextAudioTs",null);h(this,"videoSampleDuration",null);h(this,"isAudioContiguous",!1);h(this,"isVideoContiguous",!1);h(this,"videoTrackConfig");if(this.observer=t,this.config=r,this.typeSupported=i,this.ISGenerated=!1,Te===null){let u=(navigator.userAgent||"").match(/Chrome\/(\d+)/i);Te=u?parseInt(u[1]):0}if(Ct===null){let a=navigator.userAgent.match(/Safari\/(\d+)/i);Ct=a?parseInt(a[1]):0}}destroy(){this.config=this.videoTrackConfig=this._initPTS=this._initDTS=null}resetTimeStamp(t){let r=this._initPTS;(!r||!t||t.trackId!==r.trackId||t.baseTime!==r.baseTime||t.timescale!==r.timescale)&&this.log(`Reset initPTS: ${r&&Pt(r)} > ${t&&Pt(t)}`),this._initPTS=this._initDTS=t}resetNextTimestamp(){this.log("reset next timestamp"),this.isVideoContiguous=!1,this.isAudioContiguous=!1}resetInitSegment(){this.log("ISGenerated flag reset"),this.ISGenerated=!1,this.videoTrackConfig=void 0}getVideoStartPts(t){let r=!1,i=t[0].pts,s=t.reduce((a,u)=>{let o=u.pts,l=o-a;return l<-4294967296&&(r=!0,o=te(o,i),l=o-a),l>0?a:o},i);return r&&this.debug("PTS rollover detected"),s}remux(t,r,i,s,a,u,o,l){let d,c,f,x,m,y,g=a,D=a,S=t.pid>-1,b=r.pid>-1,A=r.samples.length,I=t.samples.length>0,L=o&&A>0||A>1;if((!S||I)&&(!b||L)||this.ISGenerated||o){if(this.ISGenerated){let R=this.videoTrackConfig;(R&&(r.width!==R.width||r.height!==R.height||r.pixelRatio?.[0]!==R.pixelRatio?.[0]||r.pixelRatio?.[1]!==R.pixelRatio?.[1])||!R&&L||this.nextAudioTs===null&&I)&&this.resetInitSegment()}this.ISGenerated||(f=this.generateIS(t,r,a,u));let _=this.isVideoContiguous,k=-1,C;if(L&&(k=kn(r.samples),!_&&this.config.forceKeyFrameOnDiscontinuity))if(y=!0,k>0){this.warn(`Dropped ${k} out of ${A} video samples due to a missing keyframe`);let R=this.getVideoStartPts(r.samples);r.samples=r.samples.slice(k),r.dropped+=k,D+=(r.samples[0].pts-R)/r.inputTimeScale,C=D}else k===-1&&(this.warn(`No keyframe found out of ${A} video samples`),y=!1);if(this.ISGenerated){if(I&&L){let R=this.getVideoStartPts(r.samples),O=(te(t.samples[0].pts,R)-R)/r.inputTimeScale;g+=Math.max(0,O),D+=Math.max(0,-O)}if(I){if(t.samplerate||(this.warn("regenerate InitSegment as audio detected"),f=this.generateIS(t,r,a,u)),c=this.remuxAudio(t,g,this.isAudioContiguous,u,b||L||l==="audio"?D:void 0),L){let R=c?c.endPTS-c.startPTS:0;r.inputTimeScale||(this.warn("regenerate InitSegment as video detected"),f=this.generateIS(t,r,a,u)),d=this.remuxVideo(r,D,_,R)}}else L&&(d=this.remuxVideo(r,D,_,0));d&&(d.firstKeyFrame=k,d.independent=k!==-1,d.firstKeyFramePTS=C)}}return this.ISGenerated&&this._initPTS&&this._initDTS&&(i.samples.length&&(m=kt(i,a,this._initPTS,this._initDTS)),s.samples.length&&(x=wt(s,a,this._initPTS))),{audio:c,video:d,initSegment:f,independent:y,text:x,id3:m}}computeInitPts(t,r,i,s){let a=Math.round(i*r),u=te(t,a);if(u<a+r)for(this.log(`Adjusting PTS for rollover in timeline near ${(a-u)/r} ${s}`);u<a+r;)u+=8589934592;return u-a}generateIS(t,r,i,s){let a=t.samples,u=r.samples,o=this.typeSupported,l={},d=this._initPTS,c=!d||s,f="audio/mp4",x,m,y,g=-1;if(c&&(x=m=1/0),t.config&&a.length){switch(t.timescale=t.samplerate,t.segmentCodec){case"mp3":o.mpeg?(f="audio/mpeg",t.codec=""):o.mp3&&(t.codec="mp3");break;case"ac3":t.codec="ac-3";break}l.audio={id:"audio",container:f,codec:t.codec,initSegment:t.segmentCodec==="mp3"&&o.mpeg?new Uint8Array(0):pe.initSegment([t]),metadata:{channelCount:t.channelCount}},c&&(g=t.id,y=t.inputTimeScale,!d||y!==d.timescale?x=m=this.computeInitPts(a[0].pts,y,i,"audio"):c=!1)}if(r.sps&&r.pps&&u.length){if(r.timescale=r.inputTimeScale,l.video={id:"main",container:"video/mp4",codec:r.codec,initSegment:pe.initSegment([r]),metadata:{width:r.width,height:r.height}},c)if(g=r.id,y=r.inputTimeScale,!d||y!==d.timescale){let D=this.getVideoStartPts(u),S=te(u[0].dts,D),b=this.computeInitPts(S,y,i,"video"),A=this.computeInitPts(D,y,i,"video");m=Math.min(m,b),x=Math.min(x,A)}else c=!1;this.videoTrackConfig={width:r.width,height:r.height,pixelRatio:r.pixelRatio}}if(Object.keys(l).length)return this.ISGenerated=!0,c?(d&&this.warn(`Timestamps at playlist time: ${s?"":"~"}${i} ${x/y} != initPTS: ${d.baseTime/d.timescale} (${d.baseTime}/${d.timescale}) trackId: ${d.trackId}`),this.log(`Found initPTS at playlist time: ${i} offset: ${x/y} (${x}/${y}) trackId: ${g}`),this._initPTS={baseTime:x,timescale:y,trackId:g},this._initDTS={baseTime:m,timescale:y,trackId:g}):x=y=void 0,{tracks:l,initPTS:x,timescale:y,trackId:g}}remuxVideo(t,r,i,s){let a=t.inputTimeScale,u=t.samples,o=[],l=u.length,d=this._initPTS,c=d.baseTime*a/d.timescale,f=this.nextVideoTs,x=8,m=this.videoSampleDuration,y,g,D=Number.POSITIVE_INFINITY,S=Number.NEGATIVE_INFINITY,b=!1;if(!i||f===null){let E=c+r*a,v=u[0].pts-te(u[0].dts,u[0].pts);Te&&f!==null&&Math.abs(E-v-(f+c))<15e3?i=!0:f=E-v-c}let A=f+c;for(let E=0;E<l;E++){let v=u[E];v.pts=te(v.pts,A),v.dts=te(v.dts,A),v.dts<u[E>0?E-1:E].dts&&(b=!0)}b&&u.sort(function(E,v){let N=E.dts-v.dts,H=E.pts-v.pts;return N||H}),y=u[0].dts,g=u[u.length-1].dts;let I=g-y,L=I?Math.round(I/(l-1)):m||t.inputTimeScale/30;if(i){let E=y-A,v=E>L,N=E<-1;if((v||N)&&(v?this.warn(`${(t.segmentCodec||"").toUpperCase()}: ${be(E,!0)} ms (${E}dts) hole between fragments detected at ${r.toFixed(3)}`):this.warn(`${(t.segmentCodec||"").toUpperCase()}: ${be(-E,!0)} ms (${E}dts) overlapping between fragments detected at ${r.toFixed(3)}`),!N||A>=u[0].pts||Te)){y=A;let H=u[0].pts-E;if(v)u[0].dts=y,u[0].pts=H;else{let V=!0;for(let K=0;K<u.length&&!(u[K].dts>H&&V);K++){let se=u[K].pts;if(u[K].dts-=E,u[K].pts-=E,K<u.length-1){let ae=u[K+1].pts,xe=u[K].pts,ce=ae<=xe,Ae=ae<=se;V=ce==Ae}}}this.log(`Video: Initial PTS/DTS adjusted: ${be(H,!0)}/${be(y,!0)}, delta: ${be(E,!0)} ms`)}}y=Math.max(0,y);let T=0,_=0,k=y;for(let E=0;E<l;E++){let v=u[E],N=v.units,H=N.length,V=0;for(let K=0;K<H;K++)V+=N[K].data.length;_+=V,T+=H,v.length=V,v.dts<k?(v.dts=k,k+=L/4|0||1):k=v.dts,D=Math.min(v.pts,D),S=Math.max(v.pts,S)}g=u[l-1].dts;let C=_+4*T+8,R;try{R=new Uint8Array(C)}catch(E){this.observer.emit("hlsError","hlsError",{type:"muxError",details:"remuxAllocError",fatal:!1,error:E,bytes:C,reason:`fail allocating video mdat ${C}`});return}let B=new DataView(R.buffer);B.setUint32(0,C),R.set(pe.types.mdat,4);let O=!1,$=Number.POSITIVE_INFINITY,F=Number.POSITIVE_INFINITY,j=Number.NEGATIVE_INFINITY,P=Number.NEGATIVE_INFINITY;for(let E=0;E<l;E++){let v=u[E],N=v.units,H=0;for(let se=0,ae=N.length;se<ae;se++){let xe=N[se],ce=xe.data,Ae=xe.data.byteLength;B.setUint32(x,Ae),x+=4,R.set(ce,x),x+=Ae,H+=4+Ae}let V;if(E<l-1)m=u[E+1].dts-v.dts,V=u[E+1].pts-v.pts;else{let se=this.config,ae=E>0?v.dts-u[E-1].dts:L;if(V=E>0?v.pts-u[E-1].pts:L,se.stretchShortVideoTrack&&this.nextAudioTs!==null){let xe=Math.floor(se.maxBufferHole*a),ce=(s?D+s*a:this.nextAudioTs+c)-v.pts;ce>xe?(m=ce-ae,m<0?m=ae:O=!0,this.log(`It is approximately ${ce/90} ms to the next segment; using duration ${m/90} ms for the last video frame.`)):m=ae}else m=ae}let K=Math.round(v.pts-v.dts);$=Math.min($,m),j=Math.max(j,m),F=Math.min(F,V),P=Math.max(P,V),o.push(kr(v.key,m,H,K))}if(o.length){if(Te){if(Te<70){let E=o[0].flags;E.dependsOn=2,E.isNonSync=0}}else if(Ct&&P-F<j-$&&L/j<.025&&o[0].cts===0){this.warn("Found irregular gaps in sample duration. Using PTS instead of DTS to determine MP4 sample duration.");let E=y;for(let v=0,N=o.length;v<N;v++){let H=E+o[v].duration,V=E+o[v].cts;if(v<N-1){let K=H+o[v+1].cts;o[v].duration=K-V}else o[v].duration=v?o[v-1].duration:L;o[v].cts=0,E=H}}}m=O||!m?L:m;let M=g+m;this.nextVideoTs=f=M-c,this.videoSampleDuration=m,this.isVideoContiguous=!0;let J={data1:pe.moof(t.sequenceNumber++,y,Object.assign(t,{samples:o})),data2:R,startPTS:(D-c)/a,endPTS:(S+m-c)/a,startDTS:(y-c)/a,endDTS:f/a,type:"video",hasAudio:!1,hasVideo:!0,nb:o.length,dropped:t.dropped};return t.samples=[],t.dropped=0,J}getSamplesPerFrame(t){switch(t.segmentCodec){case"mp3":return Pn;case"ac3":return Cn;default:return Ln}}remuxAudio(t,r,i,s,a){let u=t.inputTimeScale,o=t.samplerate?t.samplerate:u,l=u/o,d=this.getSamplesPerFrame(t),c=d*l,f=this._initPTS,x=t.segmentCodec==="mp3"&&this.typeSupported.mpeg,m=[],y=a!==void 0,g=t.samples,D=x?0:8,S=this.nextAudioTs||-1,b=f.baseTime*u/f.timescale,A=b+r*u;if(this.isAudioContiguous=i=i||g.length&&S>0&&(s&&Math.abs(A-(S+b))<9e3||Math.abs(te(g[0].pts,A)-(S+b))<20*c),g.forEach(function(P){P.pts=te(P.pts,A)}),!i||S<0){let P=g.length;if(g=g.filter(M=>M.pts>=0),P!==g.length&&this.warn(`Removed ${g.length-P} of ${P} samples (initPTS ${b} / ${u})`),!g.length)return;a===0?S=0:s&&!y?S=Math.max(0,A-b):S=g[0].pts-b}if(t.segmentCodec==="aac"){let P=this.config.maxAudioFramesDrift;for(let M=0,G=S+b;M<g.length;M++){let re=g[M],J=re.pts,E=J-G,v=Math.abs(1e3*E/u);if(E<=-P*c&&y)M===0&&(this.warn(`Audio frame @ ${(J/u).toFixed(3)}s overlaps marker by ${Math.round(1e3*E/u)} ms.`),this.nextAudioTs=S=J-b,G=J);else if(E>=P*c&&v<Un&&y){let N=Math.round(E/c);for(G=J-N*c;G<0&&N&&c;)N--,G+=c;M===0&&(this.nextAudioTs=S=G-b),this.warn(`Injecting ${N} audio frames @ ${((G-b)/u).toFixed(3)}s due to ${Math.round(1e3*E/u)} ms gap.`);for(let H=0;H<N;H++){let V=Cr.getSilentFrame(t.parsedCodec||t.manifestCodec||t.codec,t.channelCount);V||(this.log("Unable to get silent frame for given audio codec; duplicating last frame instead."),V=re.unit.subarray()),g.splice(M,0,{unit:V,pts:G}),G+=c,M++}}re.pts=G,G+=c}}let I=null,L=null,T,_=0,k=g.length;for(;k--;)_+=g[k].unit.byteLength;for(let P=0,M=g.length;P<M;P++){let G=g[P],re=G.unit,J=G.pts;if(L!==null){let v=m[P-1];v.duration=Math.round((J-L)/l)}else if(i&&t.segmentCodec==="aac"&&(J=S+b),I=J,_>0){_+=D;try{T=new Uint8Array(_)}catch(v){this.observer.emit("hlsError","hlsError",{type:"muxError",details:"remuxAllocError",fatal:!1,error:v,bytes:_,reason:`fail allocating audio mdat ${_}`});return}x||(new DataView(T.buffer).setUint32(0,_),T.set(pe.types.mdat,4))}else return;T.set(re,D);let E=re.byteLength;D+=E,m.push(kr(!0,d,E,0)),L=J}let C=m.length;if(!C)return;let R=m[m.length-1];S=L-b,this.nextAudioTs=S+l*R.duration;let B=x?new Uint8Array(0):pe.moof(t.sequenceNumber++,I/l,Object.assign({},t,{samples:m}));t.samples=[];let O=(I-b)/u,$=this.nextAudioTs/u,j={data1:B,data2:T,startPTS:O,endPTS:$,startDTS:O,endDTS:$,type:"audio",hasAudio:!0,hasVideo:!1,nb:C};return this.isAudioContiguous=!0,j}};function te(n,e){let t;if(e===null)return n;for(e<n?t=-8589934592:t=8589934592;Math.abs(n-e)>4294967296;)n+=t;return n}function kn(n){for(let e=0;e<n.length;e++)if(n[e].key)return e;return-1}function kt(n,e,t,r){let i=n.samples.length;if(!i)return;let s=n.inputTimeScale;for(let u=0;u<i;u++){let o=n.samples[u];o.pts=te(o.pts-t.baseTime*s/t.timescale,e*s)/s,o.dts=te(o.dts-r.baseTime*s/r.timescale,e*s)/s}let a=n.samples;return n.samples=[],{samples:a}}function wt(n,e,t){let r=n.samples.length;if(!r)return;let i=n.inputTimeScale;for(let a=0;a<r;a++){let u=n.samples[a];u.pts=te(u.pts-t.baseTime*i/t.timescale,e*i)/i}n.samples.sort((a,u)=>a.pts-u.pts);let s=n.samples;return n.samples=[],{samples:s}}function wn(n){let e=!1,t=-1,r=!1,i;for(let s=0;s<n.length;s++){let{type:a,data:u}=n[s];a===9&&(e=!1,t=-1),a===7&&e&&(t=s,r=!1),a===8&&t>=0&&(r=!0),!(a!==1&&a!==5)&&(t>=0&&r&&u[1]&128&&(i||(i=[]),i.push({at:t,key:a===5})),e=!0,t=-1)}return i}function wr(n){let e;for(let t=0;t<n.length;t++){let r=n[t],i=r.pts===r.dts&&r.units.length>=4&&wn(r.units);if(!i){e&&e.push(r);continue}e||(e=n.slice(0,t));let s=n[t+1]?.dts-r.dts,a=s>0?Math.max(1,Math.min(3e3,Math.floor(s/(i.length+1)))):3e3,u=0;for(let o=0;o<=i.length;o++){let l=r.dts+o*a,d=r.units.slice(u,i[o]?.at),c=o===0?d.some(f=>f.type===5):i[o-1].key;e.push({...r,key:c,pts:l,dts:l,units:d}),i[o]&&(u=i[o].at)}}return e??n}var fe=class extends Pe{remux(e,t,...r){return t.segmentCodec==="avc"&&t.inputTimeScale===9e4&&(t.samples=wr(t.samples)),super.remux(e,t,...r)}};function Ft(n=!0){return typeof self>"u"?void 0:(n||!self.MediaSource)&&self.ManagedMediaSource||self.MediaSource||self.WebKitMediaSource}function Fn(n,e,t=!0){return Ft(t)?.isTypeSupported(On(n,e))??!1}function On(n,e){return`${e}/mp4;codecs=${n}`}var Ot={};function Bn(n,e=!0){if(Ot[n])return Ot[n];let t={flac:["flac","fLaC","FLAC"],opus:["opus","Opus"],"mp4a.40.34":["mp3"]}[n];for(let r=0;r<t.length;r++){if(Fn(t[r],"audio",e))return Ot[n]=t[r],t[r];if(t[r]==="mp3"&&Ft(e)?.isTypeSupported("audio/mpeg"))return""}return n}var Mn=/flac|opus|mp4a\.40\.34/i;function Fr(n,e=!0){return n.replace(Mn,t=>Bn(t.toLowerCase(),e))}var Bt=class extends ye{constructor(t,r,i,s){super("passthrough-remuxer",s);h(this,"emitInitSegment",!1);h(this,"audioCodec");h(this,"videoCodec");h(this,"initData");h(this,"initPTS",null);h(this,"initTracks");h(this,"lastEndTime",null);h(this,"isVideoContiguous",!1)}destroy(){}resetTimeStamp(t){this.lastEndTime=null;let r=this.initPTS;r&&t&&r.baseTime===t.baseTime&&r.timescale===t.timescale||(this.initPTS=t)}resetNextTimestamp(){this.isVideoContiguous=!1,this.lastEndTime=null}resetInitSegment(t,r,i,s){this.audioCodec=r,this.videoCodec=i,this.generateInitSegment(t,s),this.emitInitSegment=!0}generateInitSegment(t,r){let{audioCodec:i,videoCodec:s}=this;if(!t?.byteLength){this.initTracks=void 0,this.initData=void 0;return}let{audio:a,video:u}=this.initData=ze(t);if(r)hr(t,r);else{let l=a||u;l?.encrypted&&this.warn(`Init segment with encrypted track with has no key ("${l.codec}")!`)}a&&(i=Or(a,"audio",this)),u&&(s=Or(u,"video",this));let o={};a&&u?o.audiovideo={container:"video/mp4",codec:i+","+s,supplemental:u.supplemental,encrypted:u.encrypted,initSegment:t,id:"main"}:a?o.audio={container:"audio/mp4",codec:i,encrypted:a.encrypted,initSegment:t,id:"audio"}:u?o.video={container:"video/mp4",codec:s,supplemental:u.supplemental,encrypted:u.encrypted,initSegment:t,id:"main"}:this.warn("initSegment does not contain moov or trak boxes."),this.initTracks=o}remux(t,r,i,s,a,u){let{initPTS:o,lastEndTime:l}=this,d={audio:void 0,video:void 0,text:s,id3:i,initSegment:void 0};Number.isFinite(l)||(l=this.lastEndTime=a||0);let c=r.samples;if(!c.length)return d;let f={initPTS:void 0,timescale:void 0,trackId:void 0},x=this.initData;if(x?.length||(this.generateInitSegment(c),x=this.initData),!x?.length)return this.warn("Failed to generate initSegment."),d;this.emitInitSegment&&(f.tracks=this.initTracks,this.emitInitSegment=!1);let m=yr(c,x,this),y=x.audio?m[x.audio.id]:null,g=x.video?m[x.video.id]:null,D=et(g,1/0),S=et(y,1/0),b=et(g,0,!0),A=et(y,0,!0),I=a,L=0,T=y&&(!g||!o&&S<D||o&&o.trackId===x.audio.id),_=T?y:g;if(_){let P=_.timescale,M=_.start-a*P,G=T?x.audio.id:x.video.id;I=_.start/P,L=T?A-S:b-D,(u||!o)&&(Nn(o,I,a,L)||P!==o.timescale)&&(o&&this.warn(`Timestamps at playlist time: ${u?"":"~"}${a} ${M/P} != initPTS: ${o.baseTime/o.timescale} (${o.baseTime}/${o.timescale}) trackId: ${o.trackId}`),this.log(`Found initPTS at playlist time: ${a} offset: ${I-a} (${M}/${P}) trackId: ${G}`),o=null,f.initPTS=M,f.timescale=P,f.trackId=G)}else this.warn(`No audio or video samples found for initPTS at playlist time: ${a}`);o?(f.initPTS=o.baseTime,f.timescale=o.timescale,f.trackId=o.trackId):((!f.timescale||f.trackId===void 0||f.initPTS===void 0)&&(this.warn("Could not set initPTS"),f.initPTS=I,f.timescale=1,f.trackId=-1),this.initPTS=o={baseTime:f.initPTS,timescale:f.timescale,trackId:f.trackId});let k=I-o.baseTime/o.timescale,C=k+L;L>0?this.lastEndTime=C:(this.warn("Duration parsed from mp4 should be greater than zero"),this.resetNextTimestamp());let R=!!x.audio,B=!!x.video,O="";R&&(O+="audio"),B&&(O+="video");let $=(x.audio?x.audio.encrypted:!1)||(x.video?x.video.encrypted:!1),F={data1:c,startPTS:k,startDTS:k,endPTS:C,endDTS:C,type:O,hasAudio:R,hasVideo:B,nb:1,dropped:0,encrypted:$};d.audio=R&&!B?F:void 0,d.video=B?F:void 0;let j=g?.sampleCount;if(j){let P=g.keyFrameIndex,M=P!==-1;F.nb=j,F.dropped=P===0||this.isVideoContiguous?0:M?P:j,F.independent=M,F.firstKeyFrame=P,M&&g.keyFrameStart&&(F.firstKeyFramePTS=(g.keyFrameStart-o.baseTime)/o.timescale),this.isVideoContiguous||(d.independent=M),this.isVideoContiguous||(this.isVideoContiguous=M),F.dropped&&this.warn(`fmp4 does not start with IDR: firstIDR ${P}/${j} dropped: ${F.dropped} start: ${F.firstKeyFramePTS||"NA"}`)}return d.initSegment=f,d.id3=kt(i,a,o,o),s.samples.length&&(d.text=wt(s,a,o)),d}};function et(n,e,t=!1){return n?.start!==void 0?(n.start+(t?n.duration:0))/n.timescale:e}function Nn(n,e,t,r){if(n===null)return!0;let i=Math.max(r,1),s=e-n.baseTime/n.timescale;return Math.abs(s-t)>i}function Or(n,e,t){let r=n.codec;return r&&r.length>4?r:e==="audio"?r==="ec-3"||r==="ac-3"||r==="alac"?r:r==="fLaC"||r==="Opus"?Fr(r,!1):(t.warn(`Unhandled audio codec "${r}" in mp4 MAP`),r||"mp4a"):(t.warn(`Unhandled video codec "${r}" in mp4 MAP`),r||"avc1")}var Br=Bt;function Mr(n){return n==="AES-128"||n==="AES-256"||n==="AES-256-CTR"}function Nr(n){switch(n){case"AES-128":case"AES-256":return 0;case"AES-256-CTR":return 1;default:throw new Error(`invalid full segment method ${n}`)}}var ie;try{ie=self.performance.now.bind(self.performance)}catch{ie=Date.now}var Mt=[{demux:Rr,remux:Br},{demux:Pr,remux:fe},{demux:Dr,remux:fe},{demux:_r,remux:fe}],Ce=class{constructor(e,t,r,i,s,a){h(this,"asyncResult",!1);h(this,"logger");h(this,"observer");h(this,"typeSupported");h(this,"config");h(this,"id");h(this,"demuxer");h(this,"remuxer");h(this,"decrypter");h(this,"probe");h(this,"decryptionPromise",null);h(this,"transmuxConfig");h(this,"currentTransmuxState");this.observer=e,this.typeSupported=t,this.config=r,this.id=s,this.logger=a}configure(e){this.transmuxConfig=e,this.decrypter&&this.decrypter.reset()}push(e,t,r,i){let s=r.transmuxing;s.executeStart=ie();let a=new Uint8Array(e),{currentTransmuxState:u,transmuxConfig:o}=this;i&&(this.currentTransmuxState=i);let{contiguous:l,discontinuity:d,trackSwitch:c,accurateTimeOffset:f,timeOffset:x,initSegmentChange:m}=i||u,{audioCodec:y,videoCodec:g,defaultInitPts:D,duration:S,initSegmentData:b}=o,A=Vn(a,t);if(A&&Mr(A.method)){let _=this.getDecrypter(),k=Nr(A.method);if(_.isSync()){let C=_.softwareDecrypt(a,A.key.buffer,A.iv.buffer,k);if(r.part>-1){let B=_.flush();C=B&&B.buffer}if(!C)return s.executeEnd=ie(),Nt(r);a=new Uint8Array(C)}else return this.asyncResult=!0,this.decryptionPromise=_.webCryptoDecrypt(a,A.key.buffer,A.iv.buffer,k).then(C=>{let R=this.push(C,null,r);return this.decryptionPromise=null,R}),this.decryptionPromise}let I=this.needsProbing(d,c);if(I){let _=this.configureTransmuxer(a);if(_)return this.logger.warn(`[transmuxer] ${_.message}`),this.observer.emit("hlsError","hlsError",{type:"mediaError",details:"fragParsingError",fatal:!1,error:_,reason:_.message}),s.executeEnd=ie(),Nt(r)}(d||c||m||I)&&this.resetInitSegment(b,y,g,S,t),(d||m||I)&&this.resetInitialTimestamp(D),l||this.resetContiguity();let L=this.transmux(a,A,x,f,r);this.asyncResult=ke(L);let T=this.currentTransmuxState;return T.contiguous=!0,T.discontinuity=!1,T.trackSwitch=!1,s.executeEnd=ie(),L}flush(e){let t=e.transmuxing;t.executeStart=ie();let{decrypter:r,currentTransmuxState:i,decryptionPromise:s}=this;if(s)return this.asyncResult=!0,s.then(()=>this.flush(e));let a=[],{timeOffset:u}=i;if(r){let c=r.flush();c&&a.push(this.push(c.buffer,null,e))}let{demuxer:o,remuxer:l}=this;if(!o||!l){t.executeEnd=ie();let c=[Nt(e)];return this.asyncResult?Promise.resolve(c):c}let d=o.flush(u);return ke(d)?(this.asyncResult=!0,d.then(c=>(this.flushRemux(a,c,e),a))):(this.flushRemux(a,d,e),this.asyncResult?Promise.resolve(a):a)}flushRemux(e,t,r){let{audioTrack:i,videoTrack:s,id3Track:a,textTrack:u}=t,{accurateTimeOffset:o,timeOffset:l}=this.currentTransmuxState;this.logger.log(`[transmuxer.ts]: Flushed ${this.id} sn: ${r.sn}${r.part>-1?" part: "+r.part:""} of ${this.id==="main"?"level":"track"} ${r.level}`);let d=this.remuxer.remux(i,s,a,u,l,o,!0,this.id);e.push({remuxResult:d,chunkMeta:r}),r.transmuxing.executeEnd=ie()}resetInitialTimestamp(e){let{demuxer:t,remuxer:r}=this;!t||!r||(t.resetTimeStamp(e),r.resetTimeStamp(e))}resetContiguity(){let{demuxer:e,remuxer:t}=this;!e||!t||(e.resetContiguity(),t.resetNextTimestamp())}resetInitSegment(e,t,r,i,s){let{demuxer:a,remuxer:u}=this;!a||!u||(a.resetInitSegment(e,t,r,i),u.resetInitSegment(e,t,r,s))}destroy(){this.demuxer&&(this.demuxer.destroy(),this.demuxer=void 0),this.remuxer&&(this.remuxer.destroy(),this.remuxer=void 0)}transmux(e,t,r,i,s){let a;return t&&t.method==="SAMPLE-AES"?a=this.transmuxSampleAes(e,t,r,i,s):a=this.transmuxUnencrypted(e,r,i,s),a}transmuxUnencrypted(e,t,r,i){let{audioTrack:s,videoTrack:a,id3Track:u,textTrack:o}=this.demuxer.demux(e,t,!1,!this.config.progressive);return{remuxResult:this.remuxer.remux(s,a,u,o,t,r,!1,this.id),chunkMeta:i}}transmuxSampleAes(e,t,r,i,s){return this.demuxer.demuxSampleAes(e,t,r).then(a=>({remuxResult:this.remuxer.remux(a.audioTrack,a.videoTrack,a.id3Track,a.textTrack,r,i,!1,this.id),chunkMeta:s}))}configureTransmuxer(e){let{config:t,observer:r,typeSupported:i}=this,s;for(let d=0,c=Mt.length;d<c;d++)if(Mt[d].demux?.probe(e,this.logger)){s=Mt[d];break}if(!s)return new Error("Failed to find demuxer by probing fragment data");let a=this.demuxer,u=this.remuxer,o=s.remux,l=s.demux;(!u||!(u instanceof o))&&(this.remuxer=new o(r,t,i,this.logger)),(!a||!(a instanceof l))&&(this.demuxer=new l(r,t,i,this.logger),this.probe=l.probe)}needsProbing(e,t){return!this.demuxer||!this.remuxer||e||t}getDecrypter(){let e=this.decrypter;return e||(e=this.decrypter=new me(this.config)),e}};function Vn(n,e){let t=null;return n.byteLength>0&&e?.key!=null&&e.iv!==null&&e.method!=null&&(t=e),t}var Nt=n=>({remuxResult:{},chunkMeta:n});function ke(n){return"then"in n&&n.then instanceof Function}var Vt=[];Gn();function Gn(){self.addEventListener("message",n=>{let e=n.data,t=e.instanceNo;if(t===void 0)return;let r=Vt[t];if(e.cmd==="reset"&&(delete Vt[e.resetNo],r&&r.destroy(),e.cmd="init"),e.cmd==="init"){let i=JSON.parse(e.config),s=new nt.default;s.on("hlsFragDecrypted",Se),s.on("hlsError",Se);let a=jt(i.debug,e.id);Hn(a,t),Vt[t]=new Ce(s,e.typeSupported,i,"",e.id,a),Se("init",null,t);return}if(r)switch(e.cmd){case"configure":{r.configure(e.config);break}case"demux":{let i=r.push(e.data,e.decryptdata,e.chunkMeta,e.state);ke(i)?i.then(s=>{Gt(self,s,t)}).catch(s=>{Se("hlsError",{instanceNo:t,type:"mediaError",details:"fragParsingError",chunkMeta:e.chunkMeta,fatal:!1,error:s,err:s,reason:"transmuxer-worker push error"},t)}):Gt(self,i,t);break}case"flush":{let i=e.chunkMeta,s=r.flush(i);ke(s)?s.then(a=>{Gr(self,a,i,t)}).catch(a=>{Se("hlsError",{type:"mediaError",details:"fragParsingError",chunkMeta:e.chunkMeta,fatal:!1,error:a,err:a,reason:"transmuxer-worker flush error"},t)}):Gr(self,s,i,t);break}default:break}})}function Gt(n,e,t){if(Kn(e.remuxResult))return!1;let r=[],{audio:i,video:s}=e.remuxResult;return i&&Vr(r,i),s&&Vr(r,s),n.postMessage({event:"transmuxComplete",data:e,instanceNo:t},r),!0}function Vr(n,e){e.data1&&n.push(e.data1.buffer),e.data2&&n.push(e.data2.buffer)}function Gr(n,e,t,r){e.reduce((s,a)=>Gt(n,a,r)||s,!1)||n.postMessage({event:"transmuxComplete",data:e[0],instanceNo:r}),n.postMessage({event:"flush",data:t,instanceNo:r})}function Se(n,e,t){self.postMessage({event:n,data:e,instanceNo:t})}function Hn(n,e){for(let t in n)n[t]=function(){let r=Array.prototype.join.call(arguments," ");Se("workerLog",{logType:t,message:r},e)}}function Kn(n){return!n.audio&&!n.video&&!n.text&&!n.id3&&!n.initSegment}})();
