# Connection Margin

An independent transit transfer planner for GenHacks. It estimates how much time remains after delay, walking time, and a boarding buffer. It also evaluates a later departure using the same assumptions and supports explicitly marked next-day connections.

## Run and test

Serve this folder with `python3 -m http.server 8080`, then open http://localhost:8080. Run `node --test planner.test.mjs` to check the planner with Node.js 22 or later.

Try the 18:10 arrival and 18:26 departure in the sample form. The allowances leave a one-minute margin. Change the delay from 5 to 9 and the planner flags the first transfer while keeping the 18:45 fallback viable. Test an overnight transfer using the next-day controls.

## Devpost draft

**Track:** Open  
**Built with:** JavaScript, HTML, CSS

People planning a bus or rail connection usually see the timetable gap before considering what it takes to transfer. Connection Margin combines the user's estimates, shows the numbers behind the result, and compares a fallback when one is available. The prototype calculates in the browser without a timetable API. It does not retrieve real-time or operator-specific information.

Browser checks covered a tight transfer, a missed connection and an overnight transfer. Automated checks cover time ordering, input validation and the fallback calculation. No third-party datasets or runtime dependencies are used. AI assistance was used to draft, implement and test the project.
